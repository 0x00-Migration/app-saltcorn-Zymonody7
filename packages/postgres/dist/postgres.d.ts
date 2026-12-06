/**
 * PostgreSQL data access layer
 * @category postgres
 * @module postgres
 */
import { Pool } from "pg";
import type { PoolClient } from "pg";
import { initPGlite } from "./pglite-pool.js";
export { initPGlite };
import { mkWhere } from "@saltcorn/db-common/internal";
import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
export declare let pool: Pool | null;
/**
 * Control Logging sql statements to console
 * @param {boolean} [val = true] - if true then log sql statements to console
 */
export declare function set_sql_logging(val?: boolean): void;
/**
 * Get sql logging state
 * @returns {boolean} if true then sql logging eabled
 */
export declare function get_sql_logging(): boolean;
/**
 * Log SQL statement to console
 * @param {string} sql - SQL statement
 * @param {object} [vs] - any additional parameter
 */
export declare function sql_log(sql: string, vs?: any): void;
/**
 * Close database connection
 * @returns {Promise<void>}
 */
export declare const close: () => Promise<void>;
/**
 * Change connection (close connection and open new connection from connObj)
 * @param {object} [connObj = {}] - connection object
 * @returns {Promise<void>}
 */
export declare const changeConnection: (connObj?: any) => Promise<void>;
export declare const begin: () => Promise<void>;
export declare const commit: () => Promise<void>;
export declare const rollback: () => Promise<void>;
/**
 * Execute Select statement
 * @param {string} tbl - table name
 * @param {object} whereObj - where object
 * @param {object} [selectopts = {}] - select options
 * @returns {Promise<*>} return rows
 */
export declare const select: (tbl: string, whereObj: Where, selectopts?: SelectOptions & {
    [key: string]: any;
}) => Promise<Row[]>;
/**
 * Reset DB Schema using drop schema and recreate it
 * Atterntion! You will lost data after call this function!
 * @param {string} schema - db schema name
 * @returns {Promise<void>} no result
 */
export declare const drop_reset_schema: (schema: string) => Promise<void>;
/**
 * Create the Postgres schema backing a tenant namespace.
 * @param {string} name - tenant/schema name
 * @param {boolean} [ifNotExists] - use IF NOT EXISTS (idempotent, used by tests)
 * @returns {Promise<void>} no result
 */
export declare const create_tenant_schema: (name: string, ifNotExists?: boolean) => Promise<void>;
/**
 * Drop the Postgres schema backing a tenant namespace.
 * @param {string} name - tenant/schema name
 * @returns {Promise<void>} no result
 */
export declare const drop_tenant_schema: (name: string) => Promise<void>;
/**
 * Upsert a row into _sc_config.
 * @param {string} key
 * @param {any} value
 * @returns {Promise<void>} no result
 */
export declare const upsert_config: (key: string, value: any) => Promise<void>;
/**
 * Build the express-session Store backed by this Postgres pool.
 * @param {any} session - the express-session module instance the app uses
 * @param {object} [opts]
 * @returns {any} a session.Store instance
 */
export declare const getExpressSessionStore: (session: any, opts?: {
    pruneInterval?: number;
}) => any;
/**
 * Get count of rows in table
 * @param {string} - tbl - table name
 * @param {object} - whereObj - where object
 * @returns {Promise<number>} count of tables
 */
export declare const count: (tbl: string, whereObj: Where, opts?: SelectOptions & {
    [key: string]: any;
}) => Promise<number>;
/**
 * Get version of PostgreSQL
 * @param {boolean} short - if true return short version info else full version info
 * @returns {Promise<string>} returns version
 */
export declare const getVersion: (short?: boolean) => Promise<string>;
/**
 * Delete rows in table
 * @param {string} tbl - table name
 * @param {object} whereObj - where object
 * @param {object} [opts = {}]
 * @returns {Promise<object[]>} result of delete execution
 */
export declare const deleteWhere: (tbl: string, whereObj: Where, opts?: {
    schema?: string;
    client?: any;
}) => Promise<Row[]>;
export declare const truncate: (tbl: string) => Promise<Row[]>;
/**
 * Insert rows into table
 * @param {string} tbl - table name
 * @param {object} obj - columns names and data
 * @param {object} [opts = {}] - columns attributes
 * @returns {Promise<string>} returns primary key column or Id column value. If primary key column is not defined then return value of Id column.
 */
export declare const insert: (tbl: string, obj: Row, opts?: {
    schema?: string;
    onConflictDoNothing?: boolean;
    noid?: boolean;
    pk_name?: string;
    client?: any;
}) => Promise<any>;
/**
 * Update table records
 * @param {string} tbl - table name
 * @param {object} obj - columns names and data
 * @param {number|undefined} id - id of record (primary key column value)
 * @param {object} [opts = {}] - columns attributes
 * @returns {Promise<void>} no result
 */
export declare const update: (tbl: string, obj: Row, id: any, opts?: {
    schema?: string;
    pk_name?: string;
    client?: any;
}) => Promise<void>;
/**
 * Update table records
 * @param {string} tbl - table name
 * @param {object} obj - columns names and data
 * @param {object} whereObj - where object
 * @param {object} opts - can contain a db client for transactions
 * @returns {Promise<void>} no result
 */
export declare const updateWhere: (tbl: string, obj: Row, whereObj: Where, opts?: {
    client?: any;
}) => Promise<void>;
/**
 * Select one record
 * @param {srting} tbl - table name
 * @param {object} where - where object
 * @param {object} [selectopts = {}] - select options
 * @returns {Promise<object>} return first record from sql result
 * @throws {Error}
 */
export declare const selectOne: (tbl: string, where: Where, selectopts?: SelectOptions) => Promise<Row>;
/**
 * Select one record or null if no records
 * @param {string} tbl - table name
 * @param {object} where - where object
 * @param {object} [selectopts = {}] - select options
 * @returns {Promise<null|object>} - null if no record or first record data
 */
export declare const selectMaybeOne: (tbl: string, where: Where, selectopts?: SelectOptions) => Promise<Row | null>;
/**
 * Open db connection
 * Only for PG.
 * @returns {Promise<*>} db connection object
 */
export declare const getClient: () => Promise<PoolClient>;
/**
 * Reset sequence
 * Only for PG
 * @param {string} tblname - table name
 * @returns {Promise<void>} no result
 */
export declare const reset_sequence: (tblname: string, pkname?: string) => Promise<void>;
/**
 * Add unique constraint
 * @param {string} table_name - table name
 * @param {string[]} field_names - list of columns (members of constraint)
 * @returns {Promise<void>} no result
 */
export declare const add_unique_constraint: (table_name: string, field_names: string[]) => Promise<void>;
/**
 * Drop unique constraint
 * @param {string} table_name - table name
 * @param {string[]} field_names - list of columns (members of constraint)
 * @returns {Promise<void>} no results
 */
export declare const drop_unique_constraint: (table_name: string, field_names: string[]) => Promise<void>;
/**
 * Add index
 * @param {string} table_name - table name
 * @param {string} field_name - list of columns (members of constraint)
 * @returns {Promise<void>} no result
 */
export declare const add_index: (table_name: string, field_name: string) => Promise<void>;
/**
 * Add Full-text search index
 * @param {string} table_name - table name
 * @param {string} field_name - list of columns (members of constraint)
 * @returns {Promise<void>} no result
 */
export declare const add_fts_index: (table_name: string, field_expression: string, language?: string, disable_fts?: boolean) => Promise<void>;
export declare const drop_fts_index: (table_name: string) => Promise<void>;
/**
 * Add index
 * @param {string} table_name - table name
 * @param {string} field_name - list of columns (members of constraint)
 * @returns {Promise<void>} no result
 */
export declare const drop_index: (table_name: string, field_name: string) => Promise<void>;
/**
 * Copy data from CSV to table?
 * Only for PG
 * @param {object} fileStream - file stream
 * @param {string} tableName - table name
 * @param {string[]} fieldNames - list of columns
 * @param {object} client - db connection
 * @returns {Promise<void>} no results
 */
export declare const copyFrom: (fileStream: any, tableName: string, fieldNames: string[], client: any) => Promise<any>;
export declare const copyToJson: (fileStream: any, tableName: string, client?: any) => Promise<any>;
export declare const slugify: (s: string) => string;
export declare const time: () => Promise<Date>;
/**
 *
 * @returns
 */
export declare const listTables: () => Promise<{
    name: string;
}[]>;
/**
 *
 * @returns
 */
export declare const listUserDefinedTables: () => Promise<{
    name: string;
}[]>;
/**
 *
 * @returns
 */
export declare const listScTables: () => Promise<{
    name: string;
}[]>;
export declare const setRequestUserContext: (client: any, isLocal?: boolean) => Promise<void>;
/**
 * Run work after COMMIT, so slow or unrollbackable effects (sending email,
 * calling a remote service) don't hold the transaction's connection open.
 * Dropped on rollback; errors are logged, not thrown. Runs inline if there is
 * no transaction, or no async context (runWithTenant) to defer against.
 *
 * @param f work to run after COMMIT
 */
export declare const afterCommit: (f: () => Promise<void>) => Promise<void>;
export declare const withTransaction: (f: (rollback: () => Promise<void>) => Promise<any>, onError?: (e: Error) => any) => Promise<any>;
export declare const commitAndBeginNewTransaction: () => Promise<void>;
export declare const tryCatchInTransaction: (f: () => Promise<any>, onError?: (e: Error) => any) => Promise<any>;
export declare const openOrUseTransaction: (f: (rollback?: () => Promise<void>) => Promise<any>, onError?: (e: Error) => any) => Promise<any>;
export declare const whenTransactionisFree: (f: (rollback?: () => Promise<void>) => Promise<any>, onError?: (e: Error) => any) => Promise<any>;
export declare const query: (text: string, params?: any[]) => Promise<any>;
export { mkWhere };
export declare const driverName = "postgres";
export declare const sql_backend_display_name = "PostgreSQL";
export declare const array_agg_sql_fn = "array_agg";
export declare const serial_pk_sql_type = "serial";
export declare const json_sql_type = "jsonb";
export declare const indexable_text_sql_type = "text";
export declare const timestamp_sql_type = "timestamptz";
export declare const millis_timestamp_sql_type = "timestamp";
export declare const supports_search_path = true;
export declare const supports_multiple_schemas = true;
export declare const pools_connections = true;
export declare const supports_for_update = true;
export declare const supports_row_level_security = true;
export declare const supports_alter_table = true;
export declare const supports_non_integer_pk = true;
export declare const json_read_returns_string = false;
export declare const json_write_needs_stringify = true;
export declare const stores_dates_as_text = false;
export declare const supports_large_bind_lists = true;
export declare const supports_database_views = true;
export declare const supports_table_discovery = true;
export declare const supports_session_pruning = true;
export declare const supports_agg_order_by = true;
export declare const coerce_numeric_aggregates_to_string = false;
export declare const uses_positional_placeholders = false;
export declare const coerce_read_dates = false;
export declare const epochToTimestampSql: (param: string) => string;
export declare const truncateMillisSql: (expr: string) => string;
export declare const castExprToTextSql: (expr: string) => string;
export declare const castBindParamSql: (param: string, sqlType: "text" | "jsonb") => string;
export declare const timeDiffWithinSql: (startExpr: string, endExpr: string, seconds: number) => string;
export declare const isDistinctFromSql: (a: string, b: string) => string;
export declare const wrapDeleteSubselect: (subquery: string) => string;
export declare const text_requires_length_for_index = false;
export declare const setColumnNullabilitySql: (qTable: string, qCol: string, _sqlType: string, notNull: boolean) => string;
export declare const alterColumnTypeSql: (qTable: string, qCol: string, newType: string, using: string, def: string) => string;
export declare const changePkColumnTypeStatements: (qTable: string, qCol: string, newType: string, def: string, _wasAlreadyPk: boolean) => string[];
export declare const inline_fk_in_column_type = true;
export declare const fk_must_be_dropped_before_column = false;
export declare const fk_deferrable_clause = " DEFERRABLE";
export declare const dropForeignKeyIfExists: (qTable: string, conName: string) => Promise<void>;
export declare const replaceForeignKey: (params: {
    qTable: string;
    oldConName: string;
    newConName: string;
    colName: string;
    qRefTable: string;
    refCol: string;
    onDelete: string;
}) => Promise<void>;
export declare const addColumnWithDefault: (params: {
    qTable: string;
    colName: string;
    sqlType: string;
    bareType: string;
    required: boolean;
    defaultValue: any;
}) => Promise<void>;
export declare const isDuplicateForeignKeyError: (_e: any) => boolean;
export declare const jsonMergeExpr: (colExpr: string, param: string) => string;
export declare const supports_array_param_in = true;
export declare const deleteSessionsForUser: (userId: string, tenant: string) => Promise<void>;
export declare const deleteSessionsForTenant: (tenant: string) => Promise<void>;
export declare const dropCheckConstraintIfExists: (qTable: string, conName: string) => Promise<void>;
export declare const migration_sql_dialect = "sql_pg";
export declare const migration_translates_from_pg = false;
export declare const discovery_keys_uppercase = false;
export declare const discovery_columns_order_by = "";
export declare const discovery_pk_sql = "SELECT c.column_name, c.column_default\n      FROM information_schema.table_constraints tc\n      JOIN information_schema.constraint_column_usage AS ccu USING (constraint_schema, constraint_name)\n      JOIN information_schema.columns AS c ON c.table_schema = tc.constraint_schema\n        AND tc.table_name = c.table_name AND ccu.column_name = c.column_name\n      WHERE constraint_type = 'PRIMARY KEY' and tc.table_schema=$1 and tc.table_name = $2;";
export declare const discovery_fk_sql = "SELECT\n      tc.table_schema,\n      tc.constraint_name,\n      tc.table_name,\n      kcu.column_name,\n      ccu.table_schema AS foreign_table_schema,\n      ccu.table_name AS foreign_table_name,\n      ccu.column_name AS foreign_column_name\n  FROM\n      information_schema.table_constraints AS tc\n      JOIN information_schema.key_column_usage AS kcu\n        ON tc.constraint_name = kcu.constraint_name\n        AND tc.table_schema = kcu.table_schema\n      JOIN information_schema.constraint_column_usage AS ccu\n        ON ccu.constraint_name = tc.constraint_name\n        AND ccu.table_schema = tc.table_schema\n  WHERE tc.constraint_type = 'FOREIGN KEY' and tc.table_schema=$1 AND tc.table_name=$2;";
export declare const dropPrimaryKey: (schemaPrefix: string, tableName: string, tenantSchema: string) => Promise<void>;
export declare const deferForeignKeys: (client: {
    query: (sql: string) => Promise<any>;
}) => Promise<void>;
export declare const parseUniqueConstraintError: (msg: string, _tableName: string) => string;
export declare const uniqueConstraintFieldsKey: (fields: string[], _tableName: string) => string;
/**
 * Initializes internals of the the postgres module.
 * It must be called after importing the module.
 * @param getConnectObjectPara function returning the connection object
 */
export declare const init: (getConnectObjectPara: (connObj?: any) => any) => void;
//# sourceMappingURL=postgres.d.ts.map