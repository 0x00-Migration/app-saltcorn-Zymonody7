"use strict";
const sql = `
alter table _sc_fields add column is_unique boolean NOT NULL DEFAULT false;
`;
module.exports = { sql };
//# sourceMappingURL=202005282134.js.map