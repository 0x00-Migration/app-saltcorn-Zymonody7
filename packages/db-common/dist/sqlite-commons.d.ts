/**
 * This is the sqlite-common module
 * It contains utils for "@saltcorn/sqlite" and "@saltcorn/sqlite-mobile"
 * @module
 */
import { Row, Value, Where } from "./internal.js";
/**
 * @param v
 * @returns
 * @function
 */
export declare const reprAsJson: (v: any, jsonCol?: boolean) => boolean;
/**
 * @param opts
 * @param opts.k
 * @param  opts.v
 * @returns
 */
export declare const mkVal: ([k, v]: [string, any], jsonCol?: boolean) => Value;
/**
 * return type of buildInsertSql()
 * wraps the INSERT sql string and the values to insert
 */
export type SqlAndValues = {
    sql: string;
    valList: Array<any>;
};
/**
 * Build a INSERT INTO sql statement for one row
 * @param tbl table name
 * @param obj row to insert
 * @param opts noid, ignoreExisting, replace
 * @returns sql string and values for the placeholders
 */
export declare const buildInsertSql: (tbl: string, obj: Row, opts?: {
    noid?: boolean;
    ignoreExisting?: boolean;
    replace?: boolean;
    jsonCols?: string[];
}) => SqlAndValues;
type SqlAndValuesBulk = {
    sql: string;
    vals: string[];
};
/**
 * Build INSERT INTO sql statements for multiple rows
 * The rows are grouped by fields that are the same
 * @param tbl table name
 * @param objs rows to insert
 * @param opts noid, ignoreExisting, replace
 * @returns an array of sql strings with values for the placeholders
 */
export declare const buildInsertBulkSql: (tbl: string, objs: Row[], opts?: {
    noid?: boolean;
    ignoreExisting?: boolean;
    replace?: boolean;
}) => Array<SqlAndValuesBulk>;
/**
 *
 * @param tbl
 * @param whereObj
 * @param queryFunc
 * @returns
 */
export declare const doCount: (tbl: string, whereObj: Where | undefined, queryFunc: any, limit?: number) => Promise<number>;
/**
 *
 * @param tbl
 * @param whereObj
 * @param queryFunc
 */
export declare const doDeleteWhere: (tbl: string, whereObj: Where | undefined, queryFunc: any) => Promise<void>;
/**
 * Add unique constraint
 * @param table_name - table name
 * @param field_names - list of columns (members of constraint)
 * @returns no result
 */
export declare const do_add_index: (table_name: string, field_names: string[], query_func: any, is_unique: boolean, logger?: any) => Promise<void>;
/**
 * Drop unique constraint
 * @param table_name - table name
 * @param field_names - list of columns (members of constraint)
 * @returns no results
 */
export declare const do_drop_index: (table_name: string, field_names: string[], query_func: any, is_unique: boolean, logger?: any) => Promise<void>;
/**
 * replace spaces with dashes
 * @param s - string to slugify
 * @returns slugified string
 */
export declare const slugify: (s: string) => string;
/**
 * Run work after the current transaction commits. withTransaction here is a
 * pass-through holding no connection, so there is nothing to defer and f runs
 * immediately. For pg compatibility.
 * @param f work to run
 */
export declare const afterCommit: (f: () => Promise<void>) => Promise<void>;
/**
 * simulate the pg transaction behavior with aborted flag
 * @param f code to run in transaction
 * @param onError error callback
 * @returns result of f
 */
export declare const withTransaction: (f: Function, onError: Function) => Promise<any>;
/**
 * simulate the pg with rollback behavior
 * @param f code to run
 * @param onError error callback
 * @returns result of f
 */
export declare const tryCatchInTransaction: (f: Function, onError: Function) => Promise<any>;
/**
 * just a wrapper for withTransaction for pg compatibility
 * @param f logic to run
 * @param onError error callback
 * @returns
 */
export declare const openOrUseTransaction: (f: Function, onError: Function) => Promise<any>;
/**
 * just a wrapper for withTransaction for pg compatibility
 * @param f logic to run
 * @param onError error callback
 * @returns
 */
export declare const whenTransactionisFree: (f: Function, onError: Function) => Promise<any>;
export declare const commitAndBeginNewTransaction: () => Promise<void>;
/**
 *
 * @param queryFunc
 * @returns
 */
export declare const doListTables: (queryFunc: any) => Promise<any>;
/**
 *
 * @param queryFunc
 * @returns
 */
export declare const doListUserDefinedTables: (queryFunc: any) => Promise<any>;
/**
 *
 * @param queryFunc
 * @returns
 */
export declare const doListScTables: (queryFunc: any) => Promise<any>;
export {};
//# sourceMappingURL=sqlite-commons.d.ts.map