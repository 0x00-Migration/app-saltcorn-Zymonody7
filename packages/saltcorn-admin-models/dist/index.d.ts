/**
 * This is the backup module
 */
export declare namespace backup {
    const create_backup: (fnm?: string) => Promise<string>, restore: (fnm: string, loadAndSaveNewPlugin: (plugin: import("@saltcorn/data/models/plugin").default) => void, restore_first_user?: boolean, password?: string, onLog?: (msg: string) => void) => Promise<string | void>, create_csv_from_rows: (rows: import("@saltcorn/db-common").Row[], fnm: string) => Promise<void>;
}
/**
 * This is the pack module
 */
export declare namespace pack {
    const table_pack: (nameOrTable: string | import("@saltcorn/data/models/table").default) => Promise<import("@saltcorn/types/model-abstracts/abstract_table").TablePack>, view_pack: (name: string | import("@saltcorn/data/models/view").default) => Promise<import("@saltcorn/types/model-abstracts/abstract_view").ViewPack>, plugin_pack: (name: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_plugin").PluginPack>, page_pack: (name: string | import("@saltcorn/data/models/page").default) => Promise<import("@saltcorn/types/model-abstracts/abstract_page").PagePack>, page_group_pack: (name: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_page_group").PageGroupPack>, role_pack: (role: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_role").RolePack>, library_pack: (name: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_library").LibraryPack>, trigger_pack: (name: string | import("@saltcorn/data/models/trigger").default) => Promise<import("@saltcorn/types/model-abstracts/abstract_trigger").TriggerPack>, model_pack: (name: string, tableName: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_model").ModelPack>, model_instance_pack: (instanceName: string, modelName: string, tableName: string) => Promise<import("@saltcorn/types/model-abstracts/abstract_model_instance").ModelInstancePack>, install_pack: (pack: import("@saltcorn/types/base_types").Pack, name: string | undefined, loadAndSaveNewPlugin: (arg0: import("@saltcorn/data/models/plugin").default) => void, bare_tables?: boolean, onLog?: (msg: string) => void) => Promise<void>, fetch_available_packs: () => Promise<Array<{
        name: string;
        description: string;
    }>>, fetch_pack_by_name: (name: string) => Promise<{
        name: string;
        pack: any;
    } | null>, can_install_pack: (pack: import("@saltcorn/types/base_types").Pack) => Promise<true | {
        error?: string;
        warning?: string;
    }>, uninstall_pack: (pack: import("@saltcorn/types/base_types").Pack, name?: string) => Promise<void>, add_to_menu: (item: {
        label: string;
        type: "View" | "Page";
        viewname?: string;
        pagename?: string;
        min_role: number;
    }) => Promise<void>;
}
/**
 * This is the tenant module
 */
export declare namespace tenant {
    const create_tenant: ({ t, plugin_loader, noSignalOrDB, loadAndSaveNewPlugin, tenant_template, }: {
        t: string;
        plugin_loader: Function;
        noSignalOrDB?: boolean;
        loadAndSaveNewPlugin: (plugin: import("@saltcorn/data/models/plugin").default) => void;
        tenant_template?: string;
    }) => Promise<void>, insertTenant: (subdomain: string, email?: string, description?: string, template?: string) => Promise<string>, switchToTenant: (domain: string, newurl: string) => Promise<void>, getAllTenants: () => Promise<string[]>, getAllTenantRows: () => Promise<import("@saltcorn/db-common").Row[]>, domain_sanitize: (s: string) => string, deleteTenant: (sub: string) => Promise<void>, eachTenant: (f: () => Promise<any>) => Promise<void>, copy_tenant_template: ({ tenant_template, target, loadAndSaveNewPlugin, }: {
        tenant_template: string;
        target: string;
        loadAndSaveNewPlugin: (plugin: import("@saltcorn/data/models/plugin").default) => void;
    }) => Promise<void>;
}
//# sourceMappingURL=index.d.ts.map