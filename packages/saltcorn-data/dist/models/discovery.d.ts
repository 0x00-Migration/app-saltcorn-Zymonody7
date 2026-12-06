/**
 * DB Tables discovery to Saltcorn tables.
 * @category saltcorn-data
 * @module models/discovery
 * @subcategory models
 */
import { Row } from "@saltcorn/db-common/internal";
import { TablePack } from "@saltcorn/types/model-abstracts/abstract_table";
import { FieldCfg } from "@saltcorn/types/model-abstracts/abstract_field";
import db from "../db/index.js";
import Table from "./table.js";
/**
 * List of discoverable tables.
 * Returns all tables that can be imported to Saltcorn from current tenant database schema.
 * The tables with name started with "_sc_" and tables imported to Saltcorn are ignored.
 * @param {string} schema0 - current tenant db schema
 * @returns {Promise<object[]>} all tables that can be imported to Saltcorn from current tenant database schema
 */
declare const discoverable_tables: (schema0?: string, allTables?: boolean, dbModule0?: typeof db) => Promise<Row[]>;
/**
 * List all views in current  tenant db schema
 * @param {string} schema0 - current tenant db schema
 * @returns {Promise<object[]>} Return list of views
 */
declare const get_existing_views: (schema0?: string) => Promise<Row[]>;
/**
 * Mapping SQL Type to Saltcorn type (For Discovery)
 * @param {string} sql_name - SQL type name
 * @returns {string|void} return Saltcorn type
 */
declare const findType: (sql_name: string) => string | undefined;
declare const make_field: (c: Row) => Promise<FieldCfg | undefined>;
/**
 * Discover tables definitions
 * @param {string[]} tableNames - list of table names
 * @param {string} schema0 - db schema
 * @returns {Promise<object>}
 */
declare const discover_tables: (tableNames: string[], schema0?: string, dbModule0?: typeof db) => Promise<{
    tables: Array<TablePack>;
}>;
/**
 * Add discovered tables to Saltcorn
 * @param {object} pack - table definition
 * @returns {Promise<void>}
 */
declare const implement_discovery: (pack: {
    tables: Array<TablePack>;
}) => Promise<void>;
/**
 * Reconcile Saltcorn field metadata against physical DB columns.
 * Returns a report of matches, ghosts (in Saltcorn but not in DB),
 * and orphans (in DB but not in Saltcorn).
 * This is a read-only operation — nothing is modified.
 * @param table - Saltcorn Table instance
 * @returns {Promise<ReconcileResult>} reconciliation report
 */
declare const reconcile_table: (table: Table) => Promise<{
    table_name: string;
    fields: Array<{
        name: string;
        type?: string;
        status: "match" | "ghost" | "orphan";
    }>;
    ghost_count: number;
    orphan_count: number;
    match_count: number;
}>;
export { discoverable_tables, discover_tables, implement_discovery, get_existing_views, findType, make_field, reconcile_table, };
//# sourceMappingURL=discovery.d.ts.map