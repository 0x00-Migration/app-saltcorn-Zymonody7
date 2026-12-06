// Dopame OS Manager AI (acde:actions) handler registration for Saltcorn
(async function () {
  if (window.__scAcdeActionsRegistered) return;
  window.__scAcdeActionsRegistered = true;

  var acdeActions = null;
  try {
    var mod = await import("acde:actions");
    acdeActions = (mod && (mod.actions || mod.default)) || null;
  } catch (e) {
    // Running outside Dopame OS runtime (no acde:actions module)
    return;
  }
  if (!acdeActions || typeof acdeActions.handle !== "function") return;

  async function apiJson(url, opts) {
    opts = opts || {};
    var headers = Object.assign(
      {
        "CSRF-Token": typeof _sc_globalCsrf !== "undefined" ? _sc_globalCsrf : "",
        "X-Saltcorn-Action": "1",
      },
      opts.headers || {}
    );
    if (opts.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }
    var resp = await fetch(url, {
      method: opts.method || "GET",
      headers: headers,
      credentials: "same-origin",
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    var ct = (resp.headers.get("content-type") || "").toLowerCase();
    if (ct.indexOf("application/json") >= 0) {
      var data = await resp.json();
      if (!resp.ok || (data && data.ok === false)) {
        var errObj = (data && data.error) || {};
        return {
          error: {
            code: errObj.code || "request_failed",
            message: errObj.message || "Request failed with status " + resp.status,
          },
        };
      }
      return { ok: true, data: data };
    }
    var text = await resp.text();
    if (!resp.ok) {
      return {
        error: {
          code: "request_failed",
          message: text.slice(0, 300) || "Request failed with status " + resp.status,
        },
      };
    }
    return { ok: true, text: text };
  }

  function refreshCurrentView() {
    try {
      if (typeof window.__scAcdeReload === "function") {
        window.__scAcdeReload();
      }
    } catch (e) {}
  }

  acdeActions.handle("list_tables", async function () {
    try {
      var res = await apiJson("/api/acde/stats");
      if (res.error) return res;
      return {
        ok: true,
        output: {
          counts: res.data.stats.counts,
          tables: res.data.stats.tables,
        },
      };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });

  acdeActions.handle("create_table", async function (args) {
    try {
      var name = args && args.name ? String(args.name) : "";
      if (!name.trim()) {
        return { error: { code: "bad_request", message: "name is required" } };
      }
      var res = await apiJson("/api/acde/tables", {
        method: "POST",
        body: { name: name, fields: (args && args.fields) || [] },
      });
      if (res.error) return res;
      refreshCurrentView();
      return { ok: true, output: res.data.table };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });

  acdeActions.handle("list_rows", async function (args) {
    try {
      var table = args && args.table ? String(args.table) : "";
      if (!table.trim()) {
        return { error: { code: "bad_request", message: "table is required" } };
      }
      var q = args && args.q ? String(args.q) : "";
      var limit = args && args.limit ? Number(args.limit) : 50;
      var url =
        "/api/acde/search?table=" +
        encodeURIComponent(table) +
        "&q=" +
        encodeURIComponent(q) +
        "&limit=" +
        encodeURIComponent(String(limit));
      var res = await apiJson(url);
      if (res.error) return res;
      return {
        ok: true,
        output: {
          table: res.data.table,
          totalMatched: res.data.totalMatched,
          rows: res.data.rows,
        },
      };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });

  acdeActions.handle("insert_row", async function (args) {
    try {
      var table = args && args.table ? String(args.table) : "";
      var row = args && args.row;
      if (!table.trim() || !row || typeof row !== "object") {
        return {
          error: {
            code: "bad_request",
            message: "table and row object are required",
          },
        };
      }
      var res = await apiJson("/api/acde/import/" + encodeURIComponent(table), {
        method: "POST",
        body: { row: row },
      });
      if (res.error) return res;
      refreshCurrentView();
      return {
        ok: true,
        output: {
          table: res.data.table,
          insertedCount: res.data.insertedCount,
          ids: res.data.ids,
        },
      };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });

  acdeActions.handle("list_views_and_pages", async function () {
    try {
      var res = await apiJson("/api/acde/stats");
      if (res.error) return res;
      return {
        ok: true,
        output: {
          views: res.data.stats.views,
          pages: res.data.stats.pages,
        },
      };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });

  acdeActions.handle("export_table_csv", async function (args) {
    try {
      var table = args && args.table ? String(args.table) : "";
      if (!table.trim()) {
        return { error: { code: "bad_request", message: "table is required" } };
      }
      var res = await apiJson(
        "/api/acde/export/" + encodeURIComponent(table) + "?format=csv"
      );
      if (res.error) return res;
      return {
        ok: true,
        output: {
          table: table,
          format: "csv",
          csv: res.text || "",
        },
      };
    } catch (err) {
      return { error: { code: "failed", message: err?.message || String(err) } };
    }
  });
})();
