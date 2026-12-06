/**
 * @category db-common
 * @module internal
 */
import type { Value, Where, CoordOpts, Operator, SelectOptions, FieldLikeForFTS } from "./dbtypes.js";
export * from "./dbtypes.js";
/**
 * Transform value to correct sql name.
 * Note! Dont use other symbols than ^A-Za-z_0-9
 * @function
 * @param {string} nm
 * @returns {string}
 */
export declare const sqlsanitize: (nm: string | symbol) => string;
/**
 * Transform value to correct sql name.
 * Instead of sqlsanitize also allows .
 * For e.g. table name
 * Note! Dont use other symbols than ^A-Za-z_0-9.
 * @function
 * @param {string} nm
 * @returns {string}
 */
export declare const sqlsanitizeAllowDots: (nm: string | symbol) => string;
/**
 * Owns everything that differs syntactically between database engines, so the
 * query builders below (whereClause, mkWhere, ...) never branch on the engine.
 * Each driver package (postgres, sqlite, mysql-backend, ...) provides one.
 *
 * `is_sqlite` is kept because many call sites use it as a proxy for "no
 * schema/tenant prefix" (true only for sqlite).
 */
export type SqlDialect = {
    name: string;
    is_sqlite: boolean;
    push: (x: Value) => string;
    getValues: () => Value[];
    placeholderAt: (n: number) => string;
    like: () => string;
    regexOperator: () => string;
    castDateExpr: (doCast: boolean, s: string) => string;
    jsonExtractExpr: (fieldExpr: string, jsonPath: string, asText: boolean) => string;
    ftsWhereClause: (v: {
        fields: FieldLikeForFTS[];
        table?: string;
        searchTerm: string;
        schema?: string;
        language?: string;
        use_websearch?: boolean;
        disable_fts?: boolean;
    }) => string;
    arrayInClause: (values: Value[]) => string;
    slugifyWhereClause: (k: string, s: string) => string;
    textCastSuffix: () => string;
    randomOrderExpr?: () => string;
};
export declare const setDefaultDialectFactory: (f: (initCount?: number) => SqlDialect) => void;
export declare const ftsFieldsSqlExpr: (fields: FieldLikeForFTS[], table?: string, schema?: string) => string;
export declare const subSelectWhere: (phs: SqlDialect) => (k: string, v: {
    inSelect: {
        where: Where;
        field: string;
        table: string;
        tenant?: string;
        through?: string;
        through_pk?: string;
        valField?: string;
    };
}) => string;
type WhereAndVals = {
    where: string;
    values: Value[];
};
/**
 * Build a where-clause and its bound values for an arbitrary SqlDialect.
 * @param whereObj
 * @param dialect
 * @returns {object}
 */
export declare const mkWhereForDialect: (whereObj: Where | undefined, dialect: SqlDialect) => WhereAndVals;
/**
 * @param {object} whereObj
 * @param {boolean} is_sqlite
 * @param {number} initCount
 * @returns {object}
 */
export declare const mkWhere: (whereObj: Where | undefined, is_sqlite?: boolean, initCount?: number) => WhereAndVals;
type PlaceholderFormatter = {
    placeholderAt: (n: number) => string;
};
export declare const orderByIsObject: (object: any) => object is {
    distance: CoordOpts;
};
export declare const orderByIsOperator: (object: any) => object is {
    operator: Operator;
    target: string;
    field: string;
};
/**
 * Build the "order by / limit / offset / for update" tail of a select for a
 * given dialect. Only fmt.placeholderAt is used (rare operator-orderBy case).
 * @returns {string}
 */
export declare const mkSelectOptionsForDialect: (selopts: SelectOptions, values: any[], fmt: PlaceholderFormatter) => string;
/**
 * @param {object} selopts
 * @returns {string}
 */
export declare const mkSelectOptions: (selopts: SelectOptions, values: any[], isSQLite: boolean) => string;
export declare const prefixFieldsInWhere: (inputWhere: any, tablePrefix: string) => Where;
export declare const sqlFun: (name: string, ...args: any[]) => {
    type: string;
    name: string;
    args: any[];
};
export declare const sqlBinOp: (name: string, ...args: any[]) => {
    type: string;
    name: string;
    args: any[];
};
export declare const dbCommonModulePath: string;
//# sourceMappingURL=internal.d.ts.map