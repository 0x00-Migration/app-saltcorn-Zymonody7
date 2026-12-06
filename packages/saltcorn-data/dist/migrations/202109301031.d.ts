export const sql_pg: "CREATE TABLE IF NOT EXISTS  _sc_library (\n    id serial primary key,\n    name text NOT NULL UNIQUE,\n    icon text,\n    layout jsonb\n);";
export const sql_sqlite: "CREATE TABLE _sc_library (\n    id integer primary key,\n    name text NOT NULL UNIQUE,\n    icon text,\n    layout json\n);";
//# sourceMappingURL=202109301031.d.ts.map