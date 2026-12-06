import * as multiTenant from "./multi-tenant.js";
let tenantExport = null;
/**
 *
 * @param connObj db connection object
 * @returns
 */
export default (connObj) => {
    if (!tenantExport) {
        tenantExport = multiTenant;
    }
    if (!tenantExport)
        throw new Error("unable to initalize a tenant");
    tenantExport.init(connObj);
    return tenantExport;
};
//# sourceMappingURL=tenants.js.map