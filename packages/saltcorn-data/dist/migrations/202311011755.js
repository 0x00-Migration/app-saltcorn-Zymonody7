"use strict";
const sql_pg = `alter table _sc_pages add column "attributes" jsonb`;
const sql_sqlite = `alter table _sc_pages add column "attributes" json`;
module.exports = { sql_pg, sql_sqlite };
//# sourceMappingURL=202311011755.js.map