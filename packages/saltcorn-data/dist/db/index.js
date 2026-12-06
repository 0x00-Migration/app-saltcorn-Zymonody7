/**
 * db index
 * @category saltcorn-data
 * @module db/index
 * @subcategory db
 */
import { createRequire } from "module";
const require = createRequire(import.meta.url);
import { getConnectObject, is_sqlite } from "./connect.js";
import * as postgresPkg from "@saltcorn/postgres/postgres";
import { sqlsanitize, mkWhere, setDefaultDialectFactory, } from "@saltcorn/db-common/internal";
import { isNode } from "../utils.js";
import { getConnectObject as getConnectObjectMobile } from "./connect_mobile.js";
// reset_schema is loaded lazily (at call time) rather than statically imported:
// reset_schema -> state -> config (etc.) read db.* at module-evaluation time, so
// a static import here would form a load-time cycle in which db's default export
// is still in its temporal dead zone. Deferring it lets db/index finish first.
const reset = async (...args) => (await import("./reset_schema.js")).default(...args);
/** @type {any} */
const connectObj = isNode() ? getConnectObject() : getConnectObjectMobile();
/** @type {boolean} */
const isSQLite = is_sqlite(connectObj);
const is_node = isNode();
const initDbModule = () => {
    let dbmodule = null;
    if (connectObj.db_driver) {
        try {
            dbmodule = require(connectObj.db_driver);
        }
        catch (e) {
            if (e?.code === "MODULE_NOT_FOUND")
                throw new Error(`Database driver "${connectObj.db_driver}" is configured (db_driver) but could not be loaded. ` +
                    `Install it with: npm install ${connectObj.db_driver}`);
            throw e;
        }
        dbmodule.init(getConnectObject);
    }
    else {
        dbmodule = postgresPkg;
        dbmodule.init(getConnectObject);
    }
    if (!dbmodule)
        throw new Error("No database package found.");
    return dbmodule;
};
const dbModule = initDbModule();
if (dbModule.sqlDialectFactory)
    setDefaultDialectFactory(dbModule.sqlDialectFactory);
/** @type {db/tenant} */
import tenantsModule from "@saltcorn/db-common/tenants";
const tenant = tenantsModule(connectObj);
if (!tenant)
    throw new Error("tenant is null");
/**
 * @returns {string}
 */
const getTenantSchemaPrefix = () => isSQLite ? "" : `"${tenant.getTenantSchema()}".`;
const dbExports = {
    ...tenant,
    sqlsanitize,
    connectObj,
    isSQLite,
    is_node,
    afterCommit: async (f) => {
        await f();
    },
    ...dbModule,
    mkWhere: (q) => mkWhere(q, isSQLite),
    getTenantSchemaPrefix,
    reset,
};
globalThis.__SC_DB__ = dbExports;
export default dbExports;
//# sourceMappingURL=index.js.map