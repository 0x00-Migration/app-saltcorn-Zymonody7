import { SelectOptions, Where } from "@saltcorn/db-common/internal";
import Plugin from "@saltcorn/data/models/plugin";
import type { Row } from "@saltcorn/db-common/internal";
/**
 * Class Tenant
 */
declare class Tenant {
    subdomain: string;
    email: string;
    description: string;
    template: string;
    created: Date;
    /**
     * Library constructor
     * @param {object} o
     */
    constructor(o: Tenant);
    /**
     * Find Tenants
     * @param where
     * @param selectopts
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Tenant[]>;
    /**
     * Find one tenant
     * @param where
     */
    static findOne(where: Where): Promise<Tenant | null>;
    /**
     * Update tenant
     * @param subdomain - Subdomain to update
     * @param row - Fields to update
     * @returns {Promise<void>}
     */
    static update(subdomain: string, row: Row): Promise<void>;
}
declare const _default: {
    create_tenant: ({ t, plugin_loader, noSignalOrDB, loadAndSaveNewPlugin, tenant_template, }: {
        t: string;
        plugin_loader: Function;
        noSignalOrDB?: boolean;
        loadAndSaveNewPlugin: (plugin: Plugin) => void;
        tenant_template?: string;
    }) => Promise<void>;
    insertTenant: (subdomain: string, email?: string, description?: string, template?: string) => Promise<string>;
    switchToTenant: (domain: string, newurl: string) => Promise<void>;
    getAllTenants: () => Promise<string[]>;
    getAllTenantRows: () => Promise<Row[]>;
    domain_sanitize: (s: string) => string;
    deleteTenant: (sub: string) => Promise<void>;
    eachTenant: (f: () => Promise<any>) => Promise<void>;
    copy_tenant_template: ({ tenant_template, target, loadAndSaveNewPlugin, }: {
        tenant_template: string;
        target: string;
        loadAndSaveNewPlugin: (plugin: Plugin) => void;
    }) => Promise<void>;
    upgrade_all_tenants_plugins: (loadPlugin: (arg0: Plugin, arg1: boolean, arg2: boolean) => Promise<{
        version: string;
    } | undefined>) => Promise<void>;
    Tenant: typeof Tenant;
};
export default _default;
//# sourceMappingURL=tenant.d.ts.map