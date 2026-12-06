import { AsyncLocalStorage } from "async_hooks";
type RequestContext = {
    tenant: string;
    client?: any;
    req?: any;
    inTransaction?: boolean;
    afterCommit?: Array<() => Promise<void>>;
};
export declare const tenantNamespace: AsyncLocalStorage<RequestContext>;
/**
 * set the connection object of the multi-tenant
 * @param connObjPara
 */
export declare const init: (connObjPara: any) => void;
/**
 * Returns true if platform runs multi tenant mode
 * @returns {boolean}
 */
export declare const is_it_multi_tenant: () => boolean;
/**
 * @returns {void}
 */
export declare const enable_multi_tenant: () => void;
/**
 * Run function with tenant
 * @param {object} tenant
 * @param {function} f
 * @returns {object}
 */
export declare const runWithTenant: <Type>(tenantOrMore: string | RequestContext, f: () => Promise<Type>) => Promise<Type>;
/**
 * Get tenant schema name
 */
export declare const getTenantSchema: () => string;
export declare const getRequestContext: () => RequestContext | undefined;
export {};
//# sourceMappingURL=multi-tenant.d.ts.map