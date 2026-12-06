import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import http from "node:http";

const appDataDir = process.env.ACDE_APP_DATA || process.cwd();
const pgdataDir = path.join(appDataDir, "pgdata");
const filesDir = path.join(appDataDir, "files");
const configDir = path.join(appDataDir, "config");
const pluginsDir = path.join(appDataDir, "plugins");
const tmpDir = path.join(appDataDir, "tmp");

for (const dir of [pgdataDir, filesDir, configDir, pluginsDir, tmpDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Persist stable secrets and DB config in ACDE_APP_DATA so sessions and state survive restarts.
const saltcornConfigPath = path.join(configDir, ".saltcorn");
if (!fs.existsSync(saltcornConfigPath)) {
  const cfg = {
    user: "postgres",
    password: "pglite",
    database: "saltcorn",
    host: "localhost",
    port: 5432,
    default_schema: "public",
    file_store: filesDir,
    session_secret: crypto.randomBytes(32).toString("hex"),
    jwt_secret: crypto.randomBytes(64).toString("hex"),
  };
  fs.writeFileSync(saltcornConfigPath, JSON.stringify(cfg, null, 2));
}

// Resolve PGlite assets from either bundled backend/ or repo node_modules/.
const pgliteAssetCandidates = [
  path.join(import.meta.dir, "node_modules/@electric-sql/pglite/dist"),
  path.join(import.meta.dir, "pglite-assets"),
];
const pgliteAssetsDir = pgliteAssetCandidates.find((d) =>
  fs.existsSync(path.join(d, "pglite.wasm"))
);

process.env.SALTCORN_BUNDLE_ROOT = import.meta.dir;
process.env.SALTCORN_PGLITE_DATA = pgdataDir;
if (pgliteAssetsDir) process.env.SALTCORN_PGLITE_ASSETS = pgliteAssetsDir;
process.env.SALTCORN_FILE_STORE = filesDir;
process.env.PGUSER = "postgres";
process.env.PGPASSWORD = "pglite";
process.env.PGDATABASE = "saltcorn";
process.env.PGHOST = "localhost";
process.env.PGPORT = "5432";
if (!process.env.NODE_ENV) process.env.NODE_ENV = "production";

// Suppress unhandled rejections from killing the backend process
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection at Promise:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});
process.on("exit", (code) => {
  console.error("[saltcorn] process exit with code:", code);
});
process.on("SIGTERM", () => {
  console.error("[saltcorn] received SIGTERM");
  process.exit(0);
});

let saltcornApp:
  | ((req: http.IncomingMessage, res: http.ServerResponse) => void)
  | null = null;
let initError: string | null = null;
let resolveReady: (() => void) | null = null;
const readyPromise = new Promise<void>((r) => {
  resolveReady = r;
});

const loadingHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Starting Saltcorn…</title>
  <style data-sc-loading="1">
    body { font-family: system-ui, -apple-system, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f8f9fc; color: #334155; }
    .box { text-align: center; padding: 24px 32px; background: #fff; border-radius: 10px; box-shadow: 0 2px 12px rgba(0,0,0,.08); }
    .spin { width: 28px; height: 28px; border: 3px solid #cbd5e1; border-top-color: #4e73df; border-radius: 50%; animation: sp .8s linear infinite; margin: 0 auto 12px; }
    @keyframes sp { to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div class="box" role="status" aria-live="polite">
    <div class="spin"></div>
    <div>Starting Saltcorn…</div>
  </div>
  <script>
    (function () {
      window.__scLoadedSrcs = window.__scLoadedSrcs || new Set();
      window.__scLoadedStyles = window.__scLoadedStyles || new Set();
      function loadScriptEl(orig) {
        return new Promise(function (resolve) {
          var src = orig.getAttribute("src");
          if (src) {
            var abs = new URL(src, window.location.origin).href;
            if (window.__scLoadedSrcs.has(abs)) return resolve();
            window.__scLoadedSrcs.add(abs);
            var s = document.createElement("script");
            if (orig.type) s.type = orig.type;
            s.src = abs;
            s.async = false;
            s.onload = function () { resolve(); };
            s.onerror = function () { resolve(); };
            document.head.appendChild(s);
          } else {
            var s2 = document.createElement("script");
            if (orig.type) s2.type = orig.type;
            s2.textContent = orig.textContent;
            document.body.appendChild(s2);
            resolve();
          }
        });
      }
      async function swapFirstDoc(html, finalUrl) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        if (finalUrl) {
          try {
            var u = new URL(finalUrl, window.location.origin);
            history.replaceState(null, "", u.pathname + u.search + u.hash);
          } catch (e) {}
        }
        document.title = doc.title || "Saltcorn";
        if (doc.documentElement.getAttribute("lang")) {
          document.documentElement.setAttribute("lang", doc.documentElement.getAttribute("lang"));
        }
        if (doc.documentElement.getAttribute("dir")) {
          document.documentElement.setAttribute("dir", doc.documentElement.getAttribute("dir"));
        } else {
          document.documentElement.removeAttribute("dir");
        }
        document.querySelectorAll("head style[data-sc-loading]").forEach(function (n) { n.remove(); });
        doc.head.querySelectorAll('link[rel="stylesheet"]').forEach(function (lnk) {
          var href = lnk.getAttribute("href");
          if (!href) return;
          var abs = new URL(href, window.location.origin).href;
          if (!window.__scLoadedStyles.has(abs)) {
            window.__scLoadedStyles.add(abs);
            var el = document.createElement("link");
            el.rel = "stylesheet";
            el.href = abs;
            document.head.appendChild(el);
          }
        });
        doc.head.querySelectorAll("style").forEach(function (st) {
          var el = document.createElement("style");
          el.setAttribute("data-sc-page-style", "1");
          el.textContent = st.textContent;
          document.head.appendChild(el);
        });
        var headScripts = Array.from(doc.head.querySelectorAll("script"));
        var bodyScripts = Array.from(doc.body.querySelectorAll("script")).filter(function (s) {
          return !s.type || s.type === "text/javascript" || s.type === "application/javascript" || s.type === "module";
        });
        bodyScripts.forEach(function (s) { s.remove(); });
        for (var j = 0; j < bodyScripts.length; j++) {
          var jqSrc = bodyScripts[j].getAttribute("src") || "";
          if (jqSrc.indexOf("jquery-") >= 0 || (jqSrc.indexOf("jquery") >= 0 && jqSrc.indexOf("easing") < 0)) {
            await loadScriptEl(bodyScripts[j]);
          }
        }
        if (window.jQuery && window.jQuery.holdReady) {
          window.jQuery.holdReady(true);
        }
        for (var i = 0; i < headScripts.length; i++) {
          await loadScriptEl(headScripts[i]);
        }
        for (var j2 = 0; j2 < bodyScripts.length; j2++) {
          var scSrc = bodyScripts[j2].getAttribute("src") || "";
          if (scSrc.indexOf("/saltcorn.js") >= 0) {
            await loadScriptEl(bodyScripts[j2]);
          }
        }
        document.body.className = doc.body.className || "";
        document.body.id = doc.body.id || "";
        document.body.innerHTML = doc.body.innerHTML;
        for (var k = 0; k < bodyScripts.length; k++) {
          await loadScriptEl(bodyScripts[k]);
        }
        if (window.jQuery && window.jQuery.holdReady) {
          window.jQuery.holdReady(false);
        }
      }
      function poll() {
        fetch("/__acde_ready", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (d && d.ready) {
              fetch(window.location.pathname + window.location.search, { credentials: "same-origin" })
                .then(function (resp) {
                  var finalUrl = resp.url;
                  return resp.text().then(function (html) {
                    return swapFirstDoc(html, finalUrl);
                  });
                })
                .catch(function () { setTimeout(poll, 400); });
            } else if (d && d.error) {
              document.querySelector(".box").textContent = "Startup error: " + d.error;
            } else {
              setTimeout(poll, 250);
            }
          })
          .catch(function () { setTimeout(poll, 400); });
      }
      poll();
    })();
  </script>
</body>
</html>`;

const port = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  if (req.url === "/__acde_ready") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify({ ready: !!saltcornApp, error: initError }));
    return;
  }
  if (saltcornApp) {
    saltcornApp(req, res);
    return;
  }
  if (initError) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Saltcorn startup failed: " + initError);
    return;
  }
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(loadingHtml);
});
server.setTimeout(120 * 1000);
server.listen(port, () => {
  console.log(`[saltcorn] Listening on port ${port} (data: ${appDataDir})`);
  setTimeout(() => {
    main().catch((err) => {
      console.error("[saltcorn] Fatal startup error:", err);
      initError = err?.message || String(err);
      resolveReady?.();
    });
  }, 25);
});

async function main() {
  const { initPGlite } = await import("@saltcorn/postgres/pglite-pool");
  const pg = await initPGlite(pgdataDir, pgliteAssetsDir);

  const dbMod = await import("@saltcorn/data/db");
  const db = dbMod.default;
  const { migrate } = await import("@saltcorn/data/migrate");
  const { getState } = await import("@saltcorn/data/db/state");
  const { setConfig, getConfig } = await import("@saltcorn/data/models/config");

  const checkRes = await pg.query(
    "SELECT to_regclass('public._sc_config') AS reg"
  );
  const isInitialized = !!checkRes.rows?.[0]?.reg;

  if (!isInitialized) {
    console.log("[saltcorn] Initializing Saltcorn schema in PGlite...");
    await db.reset(true, "public");
    await setConfig("cookie_samesite", "Lax");
    await setConfig("force_secure_cookies", false);
    console.log("[saltcorn] Initial schema and migrations complete.");
  } else {
    await db.runWithTenant("public", async () => {
      await migrate("public", false);
    });
    const samesite = await getConfig("cookie_samesite", "Lax");
    if (!samesite || samesite === "None" || samesite === "Unset") {
      await setConfig("cookie_samesite", "Lax");
    }
  }

  await getState().refresh(true);

  const getAppMod = await import("@saltcorn/server/app");
  const getApp = getAppMod.default;
  const app = await getApp({ disableMigrate: true });

  // Attach Socket.IO on the same HTTP server for Saltcorn real-time UI events
  try {
    const socketio = await import("socket.io");
    const io = new socketio.Server({ transports: ["websocket"] });
    io.attach(server);
  } catch (e) {
    console.warn("[saltcorn] Socket.IO optional attach skipped:", e);
  }

  saltcornApp = app;
  resolveReady?.();
  console.log("[saltcorn] Ready.");
}
