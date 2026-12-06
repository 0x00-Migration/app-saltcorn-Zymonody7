export const sql_pg: "CREATE TABLE IF NOT EXISTS _sc_snapshots (\n    id serial primary key,\n    created timestamptz NOT NULL,\n    pack jsonb\n);";
export const sql_sqlite: "CREATE TABLE _sc_snapshots (\n    id integer primary key,\n    created timestamptz NOT NULL,\n    pack json\n);";
//# sourceMappingURL=202207252150.d.ts.map