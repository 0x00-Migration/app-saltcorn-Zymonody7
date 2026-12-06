import { EventEmitter } from "events";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { PGlite } from "@electric-sql/pglite";
import PlainDate from "@saltcorn/plain-date";
let sharedPglite = null;
let initPromise = null;
function resolvePgliteAssetsDir() {
    const bundleRoot = process.env.SALTCORN_BUNDLE_ROOT;
    const candidates = [
        process.env.SALTCORN_PGLITE_ASSETS,
        bundleRoot ? path.join(bundleRoot, "pglite-assets") : null,
        bundleRoot
            ? path.join(bundleRoot, "node_modules/@electric-sql/pglite/dist")
            : null,
        path.join(process.cwd(), "pglite-assets"),
    ].filter(Boolean);
    for (const dir of candidates) {
        if (fs.existsSync(path.join(dir, "pglite.wasm"))) {
            return dir;
        }
    }
    return null;
}
export async function initPGlite(dataDir, assetsDir) {
    if (sharedPglite)
        return sharedPglite;
    if (globalThis.__SALTCORN_PGLITE__) {
        sharedPglite = globalThis.__SALTCORN_PGLITE__;
        return sharedPglite;
    }
    if (initPromise)
        return initPromise;
    initPromise = (async () => {
        const resolvedDataDir = dataDir ||
            process.env.SALTCORN_PGLITE_DATA ||
            (process.env.ACDE_APP_DATA
                ? path.join(process.env.ACDE_APP_DATA, "pgdata")
                : path.join(process.cwd(), "pgdata"));
        fs.mkdirSync(resolvedDataDir, { recursive: true });
        const resolvedAssets = assetsDir || resolvePgliteAssetsDir();
        const opts = {
            dataDir: resolvedDataDir,
            parsers: {
                1082: (d) => (d === null ? null : new PlainDate(d)),
            },
        };
        if (resolvedAssets) {
            const wasmBytes = fs.readFileSync(path.join(resolvedAssets, "pglite.wasm"));
            const initdbWasmBytes = fs.readFileSync(path.join(resolvedAssets, "initdb.wasm"));
            const dataBytes = fs.readFileSync(path.join(resolvedAssets, "pglite.data"));
            const wasmMod = globalThis.WebAssembly;
            opts.pgliteWasmModule = await wasmMod.compile(wasmBytes);
            opts.initdbWasmModule = await wasmMod.compile(initdbWasmBytes);
            const BlobCtor = globalThis.Blob;
            opts.fsBundle = new BlobCtor([dataBytes]);
            const pgTrgmPath = path.join(resolvedAssets, "pg_trgm.tar.gz");
            const uuidOsspPath = path.join(resolvedAssets, "uuid-ossp.tar.gz");
            const extensions = {};
            if (fs.existsSync(pgTrgmPath)) {
                extensions.pg_trgm = {
                    name: "pg_trgm",
                    setup: async () => ({
                        bundlePath: pathToFileURL(pgTrgmPath),
                    }),
                };
            }
            if (fs.existsSync(uuidOsspPath)) {
                extensions.uuid_ossp = {
                    name: "uuid-ossp",
                    setup: async () => ({
                        bundlePath: pathToFileURL(uuidOsspPath),
                    }),
                };
            }
            opts.extensions = extensions;
        }
        const instance = await PGlite.create(opts);
        sharedPglite = instance;
        globalThis.__SALTCORN_PGLITE__ = instance;
        return instance;
    })();
    return initPromise;
}
function normalizeQueryArgs(textOrConfig, paramsOrCb, maybeCb) {
    let text = "";
    let values;
    let rowMode;
    let cb;
    if (typeof textOrConfig === "string") {
        text = textOrConfig;
        if (typeof paramsOrCb === "function") {
            cb = paramsOrCb;
        }
        else {
            values = paramsOrCb;
            if (typeof maybeCb === "function")
                cb = maybeCb;
        }
    }
    else if (textOrConfig && typeof textOrConfig === "object") {
        text = textOrConfig.text || "";
        values = textOrConfig.values;
        rowMode = textOrConfig.rowMode;
        if (typeof paramsOrCb === "function")
            cb = paramsOrCb;
        else if (typeof maybeCb === "function")
            cb = maybeCb;
    }
    return { text, values, rowMode, cb };
}
function normalizeParam(v) {
    if (v === undefined)
        return null;
    if (v instanceof PlainDate) {
        return `${v.year}-${String(v.month).padStart(2, "0")}-${String(v.day).padStart(2, "0")}`;
    }
    return v;
}
async function execOnPglite(pg, text, values, rowMode) {
    const trimmed = text.trim();
    if (!trimmed) {
        return { rows: [], rowCount: 0, fields: [] };
    }
    const normalizedValues = values?.map(normalizeParam);
    if (normalizedValues && normalizedValues.length > 0) {
        const res = await pg.query(text, normalizedValues, rowMode ? { rowMode } : undefined);
        return {
            rows: res.rows || [],
            rowCount: res.affectedRows ?? res.rows?.length ?? 0,
            fields: res.fields || [],
        };
    }
    // No bind parameters: use exec() when multiple SQL statements may be present
    if (!rowMode && trimmed.includes(";")) {
        const results = await pg.exec(text);
        const last = results.length > 0 ? results[results.length - 1] : undefined;
        return {
            rows: last?.rows || [],
            rowCount: last?.affectedRows ?? last?.rows?.length ?? 0,
            fields: last?.fields || [],
        };
    }
    const res = await pg.query(text, [], rowMode ? { rowMode } : undefined);
    return {
        rows: res.rows || [],
        rowCount: res.affectedRows ?? res.rows?.length ?? 0,
        fields: res.fields || [],
    };
}
class AsyncMutex {
    constructor() {
        this.locked = false;
        this.queue = [];
    }
    async acquire() {
        if (!this.locked) {
            this.locked = true;
            return this.createRelease();
        }
        return new Promise((resolve) => {
            this.queue.push(() => {
                resolve(this.createRelease());
            });
        });
    }
    createRelease() {
        let released = false;
        return () => {
            if (released)
                return;
            released = true;
            const next = this.queue.shift();
            if (next)
                next();
            else
                this.locked = false;
        };
    }
}
export class PGliteClient extends EventEmitter {
    constructor(pgPromise, releaseFn) {
        super();
        this.processID = 1;
        this.pgPromise = pgPromise;
        this.releaseFn = releaseFn;
    }
    query(textOrConfig, paramsOrCb, maybeCb) {
        const { text, values, rowMode, cb } = normalizeQueryArgs(textOrConfig, paramsOrCb, maybeCb);
        const p = this.pgPromise.then((pg) => execOnPglite(pg, text, values, rowMode));
        if (cb) {
            p.then((res) => cb(null, res), (err) => cb(err));
            return;
        }
        return p;
    }
    release() {
        if (this.releaseFn) {
            const fn = this.releaseFn;
            this.releaseFn = null;
            fn();
        }
    }
}
export class PGlitePool extends EventEmitter {
    constructor(connectObj = {}) {
        super();
        this.mutex = new AsyncMutex();
        this.connectObj = connectObj;
    }
    getPg() {
        return initPGlite(this.connectObj?.pglite_data);
    }
    query(textOrConfig, paramsOrCb, maybeCb) {
        const { text, values, rowMode, cb } = normalizeQueryArgs(textOrConfig, paramsOrCb, maybeCb);
        const run = async () => {
            const release = await this.mutex.acquire();
            try {
                const pg = await this.getPg();
                return await execOnPglite(pg, text, values, rowMode);
            }
            finally {
                release();
            }
        };
        const p = run();
        if (cb) {
            p.then((res) => cb(null, res), (err) => cb(err));
            return;
        }
        return p;
    }
    async connect() {
        const release = await this.mutex.acquire();
        try {
            const pg = await this.getPg();
            return new PGliteClient(Promise.resolve(pg), release);
        }
        catch (e) {
            release();
            throw e;
        }
    }
    async end() {
        if (sharedPglite) {
            try {
                await sharedPglite.close();
            }
            catch { }
            sharedPglite = null;
            initPromise = null;
            globalThis.__SALTCORN_PGLITE__ = null;
        }
    }
}
//# sourceMappingURL=pglite-pool.js.map