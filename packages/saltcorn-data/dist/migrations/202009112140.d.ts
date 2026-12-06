export const sql_pg: "ALTER TABLE users\nADD CONSTRAINT users_unique_email UNIQUE (email);";
export const sql_sqlite: "create unique index users_unique_email on users(email);";
//# sourceMappingURL=202009112140.d.ts.map