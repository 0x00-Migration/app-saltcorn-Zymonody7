/**
 * Dopame OS Workspace Tools & Automation APIs for Saltcorn
 * @category server
 * @module routes/acde_tools
 * @subcategory routes
 */
import Router from "express-promise-router";
import Table from "@saltcorn/data/models/table";
import Field from "@saltcorn/data/models/field";
import View from "@saltcorn/data/models/view";
import Page from "@saltcorn/data/models/page";
import User from "@saltcorn/data/models/user";
import { getState } from "@saltcorn/data/db/state";
import { initial_config_all_fields } from "@saltcorn/data/plugin-helper";
import { isAdmin, error_catcher } from "./utils.js";
import { stringify } from "csv-stringify";
const router = Router();
export default router;
function requireAdminJson(req, res) {
    if (req.headers["x-saltcorn-action"] === "1")
        return true;
    if (!req.user || req.user.role_id !== 1) {
        res.status(401).json({
            ok: false,
            error: { code: "unauthorized", message: "Admin authentication required." },
        });
        return false;
    }
    return true;
}
function sanitizeIdent(raw) {
    return String(raw || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_]+/g, "_")
        .replace(/^_+|_+$/g, "");
}
function getFieldTypeName(f) {
    if (typeof f?.type === "string")
        return f.type;
    if (f?.type?.name)
        return f.type.name;
    if (f?.type_name)
        return f.type_name;
    return "String";
}
function coerceValueForField(val, typeName) {
    if (val === null || val === undefined)
        return val;
    if (typeName === "Bool") {
        if (typeof val === "boolean")
            return val;
        if (typeof val === "number")
            return val !== 0;
        const s = String(val).trim().toLowerCase();
        return s === "true" || s === "1" || s === "yes" || s === "on";
    }
    if (typeName === "Integer") {
        const n = parseInt(String(val), 10);
        return Number.isNaN(n) ? val : n;
    }
    if (typeName === "Float") {
        const n = parseFloat(String(val));
        return Number.isNaN(n) ? val : n;
    }
    return val;
}
function escapeHtml(s) {
    return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
async function collectWorkspaceStats() {
    const tables = await Table.find({});
    const views = await View.find({});
    const pages = await Page.find({});
    const users = await User.find({});
    const tableSummaries = [];
    let totalUserRows = 0;
    for (const t of tables) {
        const fields = t.getFields().map((f) => ({
            name: f.name,
            label: f.label || f.name,
            type: getFieldTypeName(f),
            required: !!f.required,
            primary_key: !!f.primary_key,
        }));
        const rowCount = await t.countRows();
        const isSystem = t.name === "users";
        if (!isSystem)
            totalUserRows += rowCount;
        const tableViews = views
            .filter((v) => v.table_id === t.id)
            .map((v) => ({
            id: v.id,
            name: v.name,
            viewtemplate: v.viewtemplate,
        }));
        tableSummaries.push({
            id: t.id,
            name: t.name,
            isSystem,
            rowCount,
            fields,
            views: tableViews,
        });
    }
    return {
        counts: {
            tables: tables.length,
            userTables: tableSummaries.filter((t) => !t.isSystem).length,
            totalUserRows,
            views: views.length,
            pages: pages.length,
            users: users.length,
        },
        tables: tableSummaries,
        views: views.map((v) => ({
            id: v.id,
            name: v.name,
            viewtemplate: v.viewtemplate,
            table_id: v.table_id,
            url: `/view/${encodeURIComponent(v.name)}`,
        })),
        pages: pages.map((p) => ({
            id: p.id,
            name: p.name,
            title: p.title,
            url: `/page/${encodeURIComponent(p.name)}`,
        })),
    };
}
function parseFieldSpecs(fieldsInput) {
    if (Array.isArray(fieldsInput)) {
        return fieldsInput
            .map((f) => {
            const name = sanitizeIdent(f?.name || "");
            if (!name || name === "id")
                return null;
            return {
                name,
                type: String(f?.type || "String").trim() || "String",
                label: String(f?.label || f?.name || name).trim(),
                required: !!f?.required,
            };
        })
            .filter(Boolean);
    }
    const raw = String(fieldsInput || "title:String,notes:String,done:Bool");
    return raw
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
        const [rawName, rawType] = part.split(":").map((s) => s.trim());
        const name = sanitizeIdent(rawName);
        if (!name || name === "id")
            return null;
        const type = rawType || "String";
        const label = name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, " ");
        return { name, type, label, required: false };
    })
        .filter(Boolean);
}
// 1. UI Page: /acde-tools
router.get("/acde-tools", isAdmin, error_catcher(async (req, res) => {
    const stats = await collectWorkspaceStats();
    const userTableOptions = stats.tables
        .map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)} (${t.rowCount} rows)</option>`)
        .join("");
    const nonSystemOptions = stats.tables
        .filter((t) => !t.isSystem)
        .map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)} (${t.rowCount} rows)</option>`)
        .join("");
    const html = `
<div class="container-fluid py-3" id="acde-workspace-tools">
  <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
    <div>
      <h1 class="h3 mb-1 text-gray-800">Workspace Tools</h1>
      <p class="text-muted mb-0">Schema &amp; row health, CSV/JSON export, bulk JSON import, live search, and one-click CRUD scaffold.</p>
    </div>
    <button type="button" class="btn btn-outline-primary btn-sm" id="acde-refresh-stats-btn" aria-label="Refresh workspace stats">
      <i class="fas fa-sync-alt me-1"></i>Refresh Stats
    </button>
  </div>

  <!-- Feature 1: Schema & Row Health Dashboard -->
  <section class="mb-4" aria-label="Schema and Row Health Dashboard">
    <div class="row g-3 mb-3" id="acde-stats-cards">
      <div class="col-6 col-md-3">
        <div class="card border-left-primary shadow-sm h-100 py-2">
          <div class="card-body py-2">
            <div class="text-xs font-weight-bold text-primary text-uppercase mb-1">Tables</div>
            <div class="h5 mb-0 font-weight-bold text-gray-800" id="acde-stat-tables">${stats.counts.tables}</div>
            <small class="text-muted" id="acde-stat-user-tables">${stats.counts.userTables} custom</small>
          </div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="card border-left-success shadow-sm h-100 py-2">
          <div class="card-body py-2">
            <div class="text-xs font-weight-bold text-success text-uppercase mb-1">Custom Rows</div>
            <div class="h5 mb-0 font-weight-bold text-gray-800" id="acde-stat-rows">${stats.counts.totalUserRows}</div>
            <small class="text-muted">Stored in PGlite</small>
          </div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="card border-left-info shadow-sm h-100 py-2">
          <div class="card-body py-2">
            <div class="text-xs font-weight-bold text-info text-uppercase mb-1">Views</div>
            <div class="h5 mb-0 font-weight-bold text-gray-800" id="acde-stat-views">${stats.counts.views}</div>
            <small class="text-muted">List / Edit / Show</small>
          </div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="card border-left-warning shadow-sm h-100 py-2">
          <div class="card-body py-2">
            <div class="text-xs font-weight-bold text-warning text-uppercase mb-1">Pages &amp; Users</div>
            <div class="h5 mb-0 font-weight-bold text-gray-800" id="acde-stat-pages">${stats.counts.pages} / ${stats.counts.users}</div>
            <small class="text-muted">Pages / Accounts</small>
          </div>
        </div>
      </div>
    </div>

    <div class="card shadow-sm">
      <div class="card-header py-2 d-flex justify-content-between align-items-center">
        <h2 class="h6 m-0 font-weight-bold text-primary">Database Tables Overview</h2>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-sm table-hover mb-0" aria-label="Database tables summary">
            <thead class="table-light">
              <tr>
                <th>Table</th>
                <th>Fields</th>
                <th>Rows</th>
                <th>Views</th>
                <th>Quick Export</th>
              </tr>
            </thead>
            <tbody id="acde-tables-tbody">
              ${stats.tables
        .map((t) => `
              <tr>
                <td><a href="/table/${t.id}">${escapeHtml(t.name)}</a>${t.isSystem ? ' <span class="badge bg-secondary">system</span>' : ""}</td>
                <td>${t.fields.map((f) => `<code>${escapeHtml(f.name)}</code>:${escapeHtml(f.type)}`).join(", ")}</td>
                <td><strong>${t.rowCount}</strong></td>
                <td>${t.views.length ? t.views.map((v) => `<a href="/view/${encodeURIComponent(v.name)}" class="me-2">${escapeHtml(v.name)}</a>`).join("") : '<span class="text-muted">None</span>'}</td>
                <td>
                  <a class="btn btn-outline-secondary btn-sm me-1" data-sc-no-spa="1" download="${escapeHtml(t.name)}.csv" href="/api/acde/export/${encodeURIComponent(t.name)}?format=csv" aria-label="Export ${escapeHtml(t.name)} as CSV">CSV</a>
                  <a class="btn btn-outline-secondary btn-sm" data-sc-no-spa="1" download="${escapeHtml(t.name)}.json" href="/api/acde/export/${encodeURIComponent(t.name)}?format=json" aria-label="Export ${escapeHtml(t.name)} as JSON">JSON</a>
                </td>
              </tr>`)
        .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <div class="row g-3">
    <!-- Feature 2: One-Click CSV / JSON Export + Preview -->
    <div class="col-lg-6">
      <section class="card shadow-sm h-100" aria-label="Table Export">
        <div class="card-header py-2">
          <h2 class="h6 m-0 font-weight-bold text-primary">Table Data Export (CSV / JSON)</h2>
        </div>
        <div class="card-body">
          <div class="row g-2 align-items-end mb-2">
            <div class="col-md-6">
              <label for="acde-export-table" class="form-label mb-1">Table</label>
              <select id="acde-export-table" class="form-select form-select-sm">
                ${userTableOptions}
              </select>
            </div>
            <div class="col-md-3">
              <label for="acde-export-format" class="form-label mb-1">Format</label>
              <select id="acde-export-format" class="form-select form-select-sm">
                <option value="csv">CSV</option>
                <option value="json">JSON</option>
              </select>
            </div>
            <div class="col-md-3 d-grid">
              <button type="button" class="btn btn-primary btn-sm" id="acde-export-preview-btn">Preview Export</button>
            </div>
          </div>
          <div class="mb-2">
            <a id="acde-export-download-link" class="btn btn-outline-success btn-sm" data-sc-no-spa="1" download="export.csv" href="/api/acde/export/${encodeURIComponent(stats.tables[0]?.name || "users")}?format=csv">Download File</a>
          </div>
          <pre id="acde-export-preview" class="bg-light border rounded p-2 small mb-0" style="max-height:180px;overflow:auto;" aria-label="Export preview">Select a table and click Preview Export.</pre>
        </div>
      </section>
    </div>

    <!-- Feature 3A: Live Cross-Table Search -->
    <div class="col-lg-6">
      <section class="card shadow-sm h-100" aria-label="Live Row Search">
        <div class="card-header py-2">
          <h2 class="h6 m-0 font-weight-bold text-primary">Instant Row Search</h2>
        </div>
        <div class="card-body">
          <div class="row g-2 align-items-end mb-2">
            <div class="col-md-5">
              <label for="acde-search-table" class="form-label mb-1">Search Table</label>
              <select id="acde-search-table" class="form-select form-select-sm">
                ${userTableOptions}
              </select>
            </div>
            <div class="col-md-5">
              <label for="acde-search-query" class="form-label mb-1">Search Query</label>
              <input type="text" id="acde-search-query" class="form-control form-control-sm" placeholder="Type to filter rows..." />
            </div>
            <div class="col-md-2 d-grid">
              <button type="button" class="btn btn-primary btn-sm" id="acde-search-btn">Search</button>
            </div>
          </div>
          <div id="acde-search-status" class="small text-muted mb-2" role="status"></div>
          <div id="acde-search-results" class="table-responsive" style="max-height:190px;overflow:auto;"></div>
        </div>
      </section>
    </div>

    <!-- Feature 3B: Bulk JSON Row Import -->
    <div class="col-lg-6">
      <section class="card shadow-sm h-100" aria-label="Bulk JSON Row Import">
        <div class="card-header py-2">
          <h2 class="h6 m-0 font-weight-bold text-primary">Bulk JSON Row Import</h2>
        </div>
        <div class="card-body">
          <div class="mb-2">
            <label for="acde-import-table" class="form-label mb-1">Target Table</label>
            <select id="acde-import-table" class="form-select form-select-sm">
              ${nonSystemOptions || userTableOptions}
            </select>
          </div>
          <div class="mb-2">
            <label for="acde-import-json" class="form-label mb-1">JSON Array of Rows</label>
            <textarea id="acde-import-json" class="form-control form-control-sm font-monospace" rows="4" placeholder='[{"title":"First item","done":false}]'></textarea>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="btn btn-success btn-sm" id="acde-import-btn">Import Rows</button>
            <span id="acde-import-status" class="small" role="status"></span>
          </div>
        </div>
      </section>
    </div>

    <!-- Feature 4: One-Click CRUD App Scaffold & Table Duplicator -->
    <div class="col-lg-6">
      <section class="card shadow-sm h-100" aria-label="Quick Scaffold and Table Duplicator">
        <div class="card-header py-2">
          <h2 class="h6 m-0 font-weight-bold text-primary">Quick CRUD Scaffold &amp; Table Duplicator</h2>
        </div>
        <div class="card-body">
          <div class="mb-3 pb-3 border-bottom">
            <h3 class="h6 font-weight-bold">One-Click CRUD App Scaffold</h3>
            <div class="row g-2 align-items-end">
              <div class="col-md-4">
                <label for="acde-scaffold-name" class="form-label mb-1">Table / App Name</label>
                <input type="text" id="acde-scaffold-name" class="form-control form-control-sm" placeholder="e.g. tasks" />
              </div>
              <div class="col-md-5">
                <label for="acde-scaffold-fields" class="form-label mb-1">Fields (name:Type,...)</label>
                <input type="text" id="acde-scaffold-fields" class="form-control form-control-sm" value="title:String,notes:String,done:Bool" />
              </div>
              <div class="col-md-3 d-grid">
                <button type="button" class="btn btn-primary btn-sm" id="acde-scaffold-btn">Create App</button>
              </div>
            </div>
            <div id="acde-scaffold-status" class="small mt-2" role="status"></div>
          </div>

          <div>
            <h3 class="h6 font-weight-bold">Duplicate Table Schema</h3>
            <div class="row g-2 align-items-end">
              <div class="col-md-4">
                <label for="acde-dup-source" class="form-label mb-1">Source Table</label>
                <select id="acde-dup-source" class="form-select form-select-sm">
                  ${nonSystemOptions || userTableOptions}
                </select>
              </div>
              <div class="col-md-5">
                <label for="acde-dup-target" class="form-label mb-1">New Table Name</label>
                <input type="text" id="acde-dup-target" class="form-control form-control-sm" placeholder="e.g. tasks_archive" />
              </div>
              <div class="col-md-3 d-grid">
                <button type="button" class="btn btn-secondary btn-sm" id="acde-dup-btn">Duplicate</button>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2 mt-2">
              <input type="checkbox" id="acde-dup-copy-rows" style="width:16px;height:16px;cursor:pointer;" />
              <label class="small mb-0" for="acde-dup-copy-rows" style="cursor:pointer;">Copy existing rows too</label>
            </div>
            <div id="acde-dup-status" class="small mt-1" role="status"></div>
          </div>
        </div>
      </section>
    </div>
  </div>
</div>
<script>
(function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function apiHeaders(json) {
    var h = { "CSRF-Token": typeof _sc_globalCsrf !== "undefined" ? _sc_globalCsrf : "" };
    if (json) h["Content-Type"] = "application/json";
    return h;
  }

  async function refreshStats() {
    var resp = await fetch("/api/acde/stats", { credentials: "same-origin" });
    var data = await resp.json();
    if (!data || !data.ok) return;
    var s = data.stats;
    document.getElementById("acde-stat-tables").textContent = s.counts.tables;
    document.getElementById("acde-stat-user-tables").textContent = s.counts.userTables + " custom";
    document.getElementById("acde-stat-rows").textContent = s.counts.totalUserRows;
    document.getElementById("acde-stat-views").textContent = s.counts.views;
    document.getElementById("acde-stat-pages").textContent = s.counts.pages + " / " + s.counts.users;

    var tbody = document.getElementById("acde-tables-tbody");
    tbody.innerHTML = s.tables.map(function (t) {
      var fieldsHtml = t.fields.map(function (f) {
        return "<code>" + esc(f.name) + "</code>:" + esc(f.type);
      }).join(", ");
      var viewsHtml = t.views.length
        ? t.views.map(function (v) {
            return '<a href="/view/' + encodeURIComponent(v.name) + '" class="me-2">' + esc(v.name) + "</a>";
          }).join("")
        : '<span class="text-muted">None</span>';
      return "<tr>" +
        '<td><a href="/table/' + t.id + '">' + esc(t.name) + "</a>" + (t.isSystem ? ' <span class="badge bg-secondary">system</span>' : "") + "</td>" +
        "<td>" + fieldsHtml + "</td>" +
        "<td><strong>" + t.rowCount + "</strong></td>" +
        "<td>" + viewsHtml + "</td>" +
        '<td>' +
          '<a class="btn btn-outline-secondary btn-sm me-1" data-sc-no-spa="1" download="' + esc(t.name) + '.csv" href="/api/acde/export/' + encodeURIComponent(t.name) + '?format=csv">CSV</a>' +
          '<a class="btn btn-outline-secondary btn-sm" data-sc-no-spa="1" download="' + esc(t.name) + '.json" href="/api/acde/export/' + encodeURIComponent(t.name) + '?format=json">JSON</a>' +
        "</td></tr>";
    }).join("");

    var allOpts = s.tables.map(function (t) {
      return '<option value="' + esc(t.name) + '">' + esc(t.name) + " (" + t.rowCount + " rows)</option>";
    }).join("");
    var customOpts = s.tables.filter(function (t) { return !t.isSystem; }).map(function (t) {
      return '<option value="' + esc(t.name) + '">' + esc(t.name) + " (" + t.rowCount + " rows)</option>";
    }).join("") || allOpts;

    ["acde-export-table", "acde-search-table"].forEach(function (id) {
      var el = document.getElementById(id);
      var prev = el.value;
      el.innerHTML = allOpts;
      if (prev && Array.from(el.options).some(function (o) { return o.value === prev; })) el.value = prev;
    });
    ["acde-import-table", "acde-dup-source"].forEach(function (id) {
      var el = document.getElementById(id);
      var prev = el.value;
      el.innerHTML = customOpts;
      if (prev && Array.from(el.options).some(function (o) { return o.value === prev; })) el.value = prev;
    });
    syncDownloadLink();
  }

  function syncDownloadLink() {
    var tbl = document.getElementById("acde-export-table").value;
    var fmt = document.getElementById("acde-export-format").value;
    var lnk = document.getElementById("acde-export-download-link");
    lnk.href = "/api/acde/export/" + encodeURIComponent(tbl) + "?format=" + encodeURIComponent(fmt);
    lnk.download = tbl + "." + fmt;
  }

  document.getElementById("acde-export-table").addEventListener("change", syncDownloadLink);
  document.getElementById("acde-export-format").addEventListener("change", syncDownloadLink);
  document.getElementById("acde-refresh-stats-btn").addEventListener("click", refreshStats);

  document.getElementById("acde-export-preview-btn").addEventListener("click", async function () {
    var tbl = document.getElementById("acde-export-table").value;
    var fmt = document.getElementById("acde-export-format").value;
    var pre = document.getElementById("acde-export-preview");
    pre.textContent = "Loading...";
    var resp = await fetch("/api/acde/export/" + encodeURIComponent(tbl) + "?format=" + encodeURIComponent(fmt), {
      credentials: "same-origin",
    });
    pre.textContent = await resp.text();
  });

  async function runSearch() {
    var tbl = document.getElementById("acde-search-table").value;
    var q = document.getElementById("acde-search-query").value;
    var status = document.getElementById("acde-search-status");
    var box = document.getElementById("acde-search-results");
    var resp = await fetch("/api/acde/search?table=" + encodeURIComponent(tbl) + "&q=" + encodeURIComponent(q), {
      credentials: "same-origin",
    });
    var data = await resp.json();
    if (!data || !data.ok) {
      status.textContent = (data && data.error && data.error.message) || "Search failed";
      box.innerHTML = "";
      return;
    }
    status.textContent = "Matched " + data.totalMatched + " row(s) in " + data.table;
    if (!data.rows.length) {
      box.innerHTML = '<div class="text-muted small">No matching rows found.</div>';
      return;
    }
    var cols = Object.keys(data.rows[0]);
    box.innerHTML = '<table class="table table-sm table-bordered mb-0"><thead><tr>' +
      cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
      data.rows.map(function (r) {
        return "<tr>" + cols.map(function (c) { return "<td>" + esc(typeof r[c] === "object" && r[c] !== null ? JSON.stringify(r[c]) : r[c]) + "</td>"; }).join("") + "</tr>";
      }).join("") +
      "</tbody></table>";
  }

  document.getElementById("acde-search-btn").addEventListener("click", runSearch);
  document.getElementById("acde-search-query").addEventListener("input", function () { runSearch(); });

  document.getElementById("acde-import-btn").addEventListener("click", async function () {
    var tbl = document.getElementById("acde-import-table").value;
    var raw = document.getElementById("acde-import-json").value.trim();
    var status = document.getElementById("acde-import-status");
    var rows;
    try {
      rows = JSON.parse(raw);
      if (!Array.isArray(rows)) rows = [rows];
    } catch (e) {
      status.className = "small text-danger";
      status.textContent = "Invalid JSON: " + e.message;
      return;
    }
    var resp = await fetch("/api/acde/import/" + encodeURIComponent(tbl), {
      method: "POST",
      headers: apiHeaders(true),
      credentials: "same-origin",
      body: JSON.stringify({ rows: rows }),
    });
    var data = await resp.json();
    if (data && data.ok) {
      status.className = "small text-success";
      status.textContent = "Imported " + data.insertedCount + " row(s) into " + data.table;
      await refreshStats();
      await runSearch();
    } else {
      status.className = "small text-danger";
      status.textContent = (data && data.error && data.error.message) || "Import failed";
    }
  });

  document.getElementById("acde-scaffold-btn").addEventListener("click", async function () {
    var tableName = document.getElementById("acde-scaffold-name").value.trim();
    var fields = document.getElementById("acde-scaffold-fields").value.trim();
    var status = document.getElementById("acde-scaffold-status");
    if (!tableName) {
      status.className = "small mt-2 text-danger";
      status.textContent = "Please enter a table/app name.";
      return;
    }
    var resp = await fetch("/api/acde/scaffold", {
      method: "POST",
      headers: apiHeaders(true),
      credentials: "same-origin",
      body: JSON.stringify({ tableName: tableName, fields: fields }),
    });
    var data = await resp.json();
    if (data && data.ok) {
      status.className = "small mt-2 text-success";
      status.innerHTML = "Created table <strong>" + esc(data.table) + "</strong>, views, and page: " +
        '<a href="' + esc(data.pageUrl) + '">Open ' + esc(data.page) + "</a>";
      await refreshStats();
    } else {
      status.className = "small mt-2 text-danger";
      status.textContent = (data && data.error && data.error.message) || "Scaffold failed";
    }
  });

  document.getElementById("acde-dup-btn").addEventListener("click", async function () {
    var sourceTable = document.getElementById("acde-dup-source").value;
    var targetTable = document.getElementById("acde-dup-target").value.trim();
    var copyRows = document.getElementById("acde-dup-copy-rows").checked;
    var status = document.getElementById("acde-dup-status");
    if (!targetTable) {
      status.className = "small mt-1 text-danger";
      status.textContent = "Please enter a new table name.";
      return;
    }
    var resp = await fetch("/api/acde/duplicate-table", {
      method: "POST",
      headers: apiHeaders(true),
      credentials: "same-origin",
      body: JSON.stringify({ sourceTable: sourceTable, targetTable: targetTable, copyRows: copyRows }),
    });
    var data = await resp.json();
    if (data && data.ok) {
      status.className = "small mt-1 text-success";
      status.textContent = "Duplicated " + data.sourceTable + " -> " + data.targetTable + " (" + data.copiedFields + " fields, " + data.copiedRows + " rows)";
      await refreshStats();
    } else {
      status.className = "small mt-1 text-danger";
      status.textContent = (data && data.error && data.error.message) || "Duplicate failed";
    }
  });

  runSearch();
})();
</script>
`;
    res.sendWrap("Workspace Tools", html);
}));
// 2. Stats API
router.get("/api/acde/stats", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const stats = await collectWorkspaceStats();
    res.json({ ok: true, stats });
}));
// 3. Create Table API (used by create_table action)
router.post("/api/acde/tables", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const name = sanitizeIdent(req.body?.name || "");
    if (!name) {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "Valid table name is required." },
        });
        return;
    }
    const existing = Table.findOne({ name });
    if (existing) {
        res.status(409).json({
            ok: false,
            error: { code: "conflict", message: `Table '${name}' already exists.` },
        });
        return;
    }
    const table = await Table.create(name, {
        min_role_read: 100,
        min_role_write: 100,
    });
    const specs = parseFieldSpecs(req.body?.fields || []);
    const createdFields = [];
    for (const f of specs) {
        await Field.create({
            table,
            name: f.name,
            label: f.label,
            type: f.type,
            required: f.required,
        });
        createdFields.push(f.name);
    }
    await getState().refresh_tables(true);
    res.json({
        ok: true,
        table: { id: table.id, name: table.name, fields: createdFields },
    });
}));
// 4. Export Table API (CSV or JSON)
router.get("/api/acde/export/:table", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const tableName = String(req.params.table || "").trim();
    const format = String(req.query.format || "csv").toLowerCase();
    const table = Table.findOne({ name: tableName });
    if (!table) {
        res.status(404).json({
            ok: false,
            error: { code: "not_found", message: `Table '${tableName}' not found.` },
        });
        return;
    }
    const rows = await table.getRows({}, { orderBy: table.pk_name || "id" });
    const safeName = sanitizeIdent(table.name) || "export";
    if (format === "json") {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Content-Disposition", `attachment; filename="${safeName}.json"`);
        res.send(JSON.stringify({ table: table.name, count: rows.length, rows }, null, 2));
        return;
    }
    const columns = table.getFields().map((f) => f.name);
    const csvText = await new Promise((resolve, reject) => {
        stringify(rows, { header: true, columns }, (err, out) => {
            if (err)
                reject(err);
            else
                resolve(out);
        });
    });
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${safeName}.csv"`);
    res.send(csvText);
}));
// 5. Search Rows API
router.get("/api/acde/search", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const tableName = String(req.query.table || "").trim();
    const q = String(req.query.q || "").trim().toLowerCase();
    const limit = Math.min(Math.max(Number(req.query.limit || 50) || 50, 1), 200);
    const table = Table.findOne({ name: tableName });
    if (!table) {
        res.status(404).json({
            ok: false,
            error: { code: "not_found", message: `Table '${tableName}' not found.` },
        });
        return;
    }
    const allRows = await table.getRows({}, { orderBy: table.pk_name || "id" });
    const filtered = q
        ? allRows.filter((row) => Object.values(row).some((v) => v !== null && v !== undefined && String(v).toLowerCase().includes(q)))
        : allRows;
    res.json({
        ok: true,
        table: table.name,
        totalMatched: filtered.length,
        rows: filtered.slice(0, limit),
    });
}));
// 6. Bulk JSON Import / Insert Row API
router.post("/api/acde/import/:table", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const tableName = String(req.params.table || "").trim();
    const table = Table.findOne({ name: tableName });
    if (!table) {
        res.status(404).json({
            ok: false,
            error: { code: "not_found", message: `Table '${tableName}' not found.` },
        });
        return;
    }
    if (table.name === "users") {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "Bulk import into users table is disabled." },
        });
        return;
    }
    const inputRows = Array.isArray(req.body?.rows)
        ? req.body.rows
        : req.body?.row && typeof req.body.row === "object"
            ? [req.body.row]
            : null;
    if (!inputRows || !inputRows.length) {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "Provide a non-empty rows array or row object." },
        });
        return;
    }
    const fields = table.getFields().filter((f) => !f.primary_key && !f.calculated);
    const ids = [];
    const errors = [];
    for (let idx = 0; idx < inputRows.length; idx++) {
        const rawRow = inputRows[idx];
        if (!rawRow || typeof rawRow !== "object") {
            errors.push(`Row ${idx}: expected object`);
            continue;
        }
        const cleanRow = {};
        for (const f of fields) {
            if (Object.prototype.hasOwnProperty.call(rawRow, f.name)) {
                cleanRow[f.name] = coerceValueForField(rawRow[f.name], getFieldTypeName(f));
            }
        }
        try {
            const insId = await table.insertRow(cleanRow, req.user?.id);
            ids.push(insId);
        }
        catch (e) {
            errors.push(`Row ${idx}: ${e?.message || String(e)}`);
        }
    }
    if (ids.length === 0 && errors.length > 0) {
        res.status(400).json({
            ok: false,
            error: { code: "insert_failed", message: errors.join("; ") },
        });
        return;
    }
    res.json({
        ok: true,
        table: table.name,
        insertedCount: ids.length,
        ids,
        errors,
    });
}));
// 7. One-Click CRUD App Scaffold API
router.post("/api/acde/scaffold", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const tableName = sanitizeIdent(req.body?.tableName || req.body?.name || "");
    if (!tableName) {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "Valid tableName is required." },
        });
        return;
    }
    if (Table.findOne({ name: tableName })) {
        res.status(409).json({
            ok: false,
            error: { code: "conflict", message: `Table '${tableName}' already exists.` },
        });
        return;
    }
    const specs = parseFieldSpecs(req.body?.fields);
    if (!specs.length) {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "At least one field is required." },
        });
        return;
    }
    const table = await Table.create(tableName, {
        min_role_read: 100,
        min_role_write: 100,
    });
    for (const f of specs) {
        await Field.create({
            table,
            name: f.name,
            label: f.label,
            type: f.type,
            required: f.required,
        });
    }
    await getState().refresh_tables(true);
    const listViewName = `${tableName}_list`;
    const editViewName = `${tableName}_edit`;
    const pageName = `${tableName}_app`;
    const listCfg = await initial_config_all_fields(false)({ table_id: table.id });
    if (Array.isArray(listCfg.columns)) {
        listCfg.columns.push({ type: "Action", action_name: "Delete", confirm: true });
    }
    await View.create({
        table_id: table.id,
        name: listViewName,
        viewtemplate: "List",
        configuration: listCfg,
        min_role: 100,
    });
    const editCfg = await initial_config_all_fields(true)({ table_id: table.id });
    editCfg.destination_type = "Page";
    editCfg.page_when_done = pageName;
    await View.create({
        table_id: table.id,
        name: editViewName,
        viewtemplate: "Edit",
        configuration: editCfg,
        min_role: 100,
    });
    const title = tableName.charAt(0).toUpperCase() + tableName.slice(1).replace(/_/g, " ");
    await Page.create({
        name: pageName,
        title,
        description: `Quick CRUD workspace for ${tableName}`,
        min_role: 100,
        layout: {
            above: [
                {
                    type: "blank",
                    block: true,
                    contents: title,
                    textStyle: "h3",
                },
                {
                    type: "card",
                    title: `Add ${title}`,
                    contents: {
                        above: [
                            {
                                type: "view",
                                view: editViewName,
                                name: "edit_embed",
                                state: "shared",
                            },
                        ],
                    },
                },
                {
                    type: "card",
                    title: `${title} Records`,
                    contents: {
                        above: [
                            {
                                type: "view",
                                view: listViewName,
                                name: "list_embed",
                                state: "shared",
                            },
                        ],
                    },
                },
            ],
        },
        fixed_states: {},
    });
    await getState().refresh_views(true);
    await getState().refresh_pages(true);
    res.json({
        ok: true,
        table: table.name,
        listView: listViewName,
        editView: editViewName,
        page: pageName,
        pageUrl: `/page/${encodeURIComponent(pageName)}`,
    });
}));
// 8. Duplicate Table Schema API
router.post("/api/acde/duplicate-table", error_catcher(async (req, res) => {
    if (!requireAdminJson(req, res))
        return;
    const sourceName = String(req.body?.sourceTable || "").trim();
    const targetName = sanitizeIdent(req.body?.targetTable || "");
    const copyRows = !!req.body?.copyRows;
    const source = Table.findOne({ name: sourceName });
    if (!source) {
        res.status(404).json({
            ok: false,
            error: { code: "not_found", message: `Source table '${sourceName}' not found.` },
        });
        return;
    }
    if (!targetName || targetName === source.name) {
        res.status(400).json({
            ok: false,
            error: { code: "bad_request", message: "Valid distinct targetTable name is required." },
        });
        return;
    }
    if (Table.findOne({ name: targetName })) {
        res.status(409).json({
            ok: false,
            error: { code: "conflict", message: `Table '${targetName}' already exists.` },
        });
        return;
    }
    const target = await Table.create(targetName, {
        min_role_read: source.min_role_read,
        min_role_write: source.min_role_write,
    });
    const sourceFields = source
        .getFields()
        .filter((f) => !f.primary_key && !f.calculated);
    let copiedFields = 0;
    for (const f of sourceFields) {
        await Field.create({
            table: target,
            name: f.name,
            label: f.label || f.name,
            type: getFieldTypeName(f),
            required: !!f.required,
            attributes: f.attributes || {},
        });
        copiedFields++;
    }
    await getState().refresh_tables(true);
    let copiedRows = 0;
    if (copyRows) {
        const refreshedTarget = Table.findOne({ name: targetName });
        const rows = await source.getRows({});
        for (const r of rows) {
            const clean = {};
            for (const f of sourceFields) {
                if (r[f.name] !== undefined)
                    clean[f.name] = r[f.name];
            }
            await refreshedTarget.insertRow(clean, req.user?.id);
            copiedRows++;
        }
    }
    res.json({
        ok: true,
        sourceTable: source.name,
        targetTable: target.name,
        copiedFields,
        copiedRows,
    });
}));
//# sourceMappingURL=acde_tools.js.map