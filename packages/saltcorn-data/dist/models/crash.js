/**
 * Crash Database Access Layer
 * @category saltcorn-data
 * @module models/crash
 * @subcategory models
 */
import { getState, getRootState } from "../db/state.js";
import db from "../db/index.js";
import moment from "moment";
/**
 * Crash Class
 * @category saltcorn-data
 */
class Crash {
    /**
     * Crash constructor
     * @param {object} o
     */
    constructor(o) {
        this.id = o.id;
        this.stack = o.stack;
        this.message = o.message;
        this.occur_at =
            typeof o.occur_at === "string" || typeof o.occur_at === "number"
                ? new Date(o.occur_at)
                : o.occur_at;
        this.tenant = o.tenant;
        this.user_id = o.user_id;
        this.body = o.body;
        this.url = o.url;
        this.headers =
            typeof o.headers === "string" ? JSON.parse(o.headers) : o.headers;
    }
    /**
     * @param {object} where
     * @param {object} selopts
     * @returns {Promise<Crash[]>}
     */
    static async find(where, selopts = {}) {
        const us = await db.select("_sc_errors", where, selopts);
        return us.map((u) => new Crash(u));
    }
    /**
     * @param {object} where
     * @returns {Promise<Crash>}
     */
    static async findOne(where) {
        const u = await db.selectOne("_sc_errors", where);
        return new Crash(u);
    }
    /**
     * @type {string}
     */
    get reltime() {
        return moment(this.occur_at).fromNow();
    }
    /**
     * @param {object} where
     * @returns {Promise<number>}
     */
    static async count(where) {
        return await db.count("_sc_errors", where || {});
    }
    /**
     * @type {string}
     */
    get msg_short() {
        return this.message.length > 90
            ? this.message.substring(0, 90)
            : this.message;
    }
    /**
     * @param {object} err
     * @param {object} [req = {}]
     * @returns {Promise<void>}
     */
    static async create(err, req = {}) {
        const schema = db.getTenantSchema();
        const payload = {
            stack: err.stack,
            message: err.message + (err.detail ? ": " + err.detail : ""),
            occur_at: new Date(),
            tenant: schema,
            user_id: req.user ? req.user.id : null,
            body: req.body || {} ? { body: req.body || {} } : null,
            url: req.url ?? "",
            headers: req.headers,
        };
        const tenants_crash_log = getRootState().getConfig("tenants_crash_log");
        getState().log(1, `ERROR: ${err.stack || err.message}`);
        if (tenants_crash_log) {
            await db.insert("_sc_errors", payload);
        }
        else {
            await db.runWithTenant(db.connectObj.default_schema, async () => {
                await db.insert("_sc_errors", payload);
            });
        }
        const Trigger = (await import("./trigger.js")).default;
        Trigger.emitEvent("Error", null, req.user, payload);
    }
}
export default Crash;
//# sourceMappingURL=crash.js.map