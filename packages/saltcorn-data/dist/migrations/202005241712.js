"use strict";
const sql = `
alter table _sc_plugins add column version text default 'latest';
`;
module.exports = { sql };
//# sourceMappingURL=202005241712.js.map