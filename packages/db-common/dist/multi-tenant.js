/**
 * This is the multi tenant module
 * @module
 */
import { sqlsanitize } from "./internal.js";
import { AsyncLocalStorage } from "async_hooks";
let is_multi_tenant = true;
let connObj = null;
export const tenantNamespace = new AsyncLocalStorage();
/**
 * set the connection object of the multi-tenant
 * @param connObjPara
 */
export const init = (connObjPara) => {
    connObj = connObjPara;
    is_multi_tenant = connObjPara.multi_tenant;
};
/**
 * Returns true if platform runs multi tenant mode
 * @returns {boolean}
 */
export const is_it_multi_tenant = () => is_multi_tenant;
/**
 * @returns {void}
 */
export const enable_multi_tenant = () => { };
/**
 * Run function with tenant
 * @param {object} tenant
 * @param {function} f
 * @returns {object}
 */
export const runWithTenant = (tenantOrMore, f) => {
    const tenant0 = typeof tenantOrMore === "string" ? tenantOrMore : tenantOrMore?.tenant;
    const tenant = sqlsanitize(tenant0).toLowerCase();
    const client = typeof tenantOrMore === "string" ? null : tenantOrMore.client;
    const req = typeof tenantOrMore === "string" ? null : tenantOrMore.req;
    return tenantNamespace.run({ tenant, client, req }, f);
};
/**
 * Get tenant schema name
 */
export const getTenantSchema = () => {
    if (!connObj)
        throw new Error("The connection object is not initialized");
    const storeVal = tenantNamespace.getStore();
    return storeVal?.tenant || connObj.default_schema;
};
export const getRequestContext = () => {
    if (!connObj)
        throw new Error("The connection object is not initialized");
    const storeVal = tenantNamespace.getStore();
    return storeVal;
};
//# sourceMappingURL=multi-tenant.js.map