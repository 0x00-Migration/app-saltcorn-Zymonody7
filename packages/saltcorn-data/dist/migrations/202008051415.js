"use strict";
const sql = `
alter table _sc_plugins add column configuration jsonb;
`;
module.exports = { sql };
//# sourceMappingURL=202008051415.js.map