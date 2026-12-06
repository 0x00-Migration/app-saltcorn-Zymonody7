/**
 * Packs
 * @category saltcorn-admin-models
 * @module pack
 */
import Table from "@saltcorn/data/models/table";
import View from "@saltcorn/data/models/view";
import Trigger from "@saltcorn/data/models/trigger";
import Page from "@saltcorn/data/models/page";
import Tag from "@saltcorn/data/models/tag";
import EventLog from "@saltcorn/data/models/eventlog";
import type { Pack } from "@saltcorn/types/base_types";
import type { PagePack } from "@saltcorn/types/model-abstracts/abstract_page";
import type Plugin from "@saltcorn/data/models/plugin";
import type { ViewPack } from "@saltcorn/types/model-abstracts/abstract_view";
import type { PageGroupPack } from "@saltcorn/types/model-abstracts/abstract_page_group";
import type { TablePack } from "@saltcorn/types/model-abstracts/abstract_table";
import type { PluginPack } from "@saltcorn/types/model-abstracts/abstract_plugin";
import type { LibraryPack } from "@saltcorn/types/model-abstracts/abstract_library";
import type { TriggerPack } from "@saltcorn/types/model-abstracts/abstract_trigger";
import type { RolePack } from "@saltcorn/types/model-abstracts/abstract_role";
import type { EventLogPack } from "@saltcorn/types/model-abstracts/abstract_event_log";
import type { ModelPack } from "@saltcorn/types/model-abstracts/abstract_model";
import type { ModelInstancePack } from "@saltcorn/types/model-abstracts/abstract_model_instance";
import type { TagPack } from "@saltcorn/types/model-abstracts/abstract_tag";
declare const _default: {
    table_pack: (nameOrTable: string | Table) => Promise<TablePack>;
    view_pack: (name: string | View) => Promise<ViewPack>;
    plugin_pack: (name: string) => Promise<PluginPack>;
    page_pack: (name: string | Page) => Promise<PagePack>;
    page_group_pack: (name: string) => Promise<PageGroupPack>;
    role_pack: (role: string) => Promise<RolePack>;
    library_pack: (name: string) => Promise<LibraryPack>;
    trigger_pack: (name: string | Trigger) => Promise<TriggerPack>;
    tag_pack: (name: string | Tag) => Promise<TagPack>;
    model_pack: (name: string, tableName: string) => Promise<ModelPack>;
    model_instance_pack: (instanceName: string, modelName: string, tableName: string) => Promise<ModelInstancePack>;
    event_log_pack: (eventLog: EventLog) => Promise<EventLogPack>;
    install_pack: (pack: Pack, name: string | undefined, loadAndSaveNewPlugin: (arg0: Plugin) => void, bare_tables?: boolean, onLog?: (msg: string) => void) => Promise<void>;
    fetch_available_packs: () => Promise<Array<{
        name: string;
        description: string;
    }>>;
    get_cached_packs: () => Array<{
        name: string;
    }>;
    fetch_pack_by_name: (name: string) => Promise<{
        name: string;
        pack: any;
    } | null>;
    can_install_pack: (pack: Pack) => Promise<true | {
        error?: string;
        warning?: string;
    }>;
    uninstall_pack: (pack: Pack, name?: string) => Promise<void>;
    add_to_menu: (item: {
        label: string;
        type: "View" | "Page";
        viewname?: string;
        pagename?: string;
        min_role: number;
    }) => Promise<void>;
    create_pack_from_tag: (tag: Tag) => Promise<any>;
    filter_pack: (pack: Pack, options: {
        configuration: boolean;
        site_name: boolean;
        base_url: boolean;
        email_settings: boolean;
        ssl_settings: boolean;
        modules: boolean;
        system_rows?: boolean;
    }) => void;
};
export default _default;
//# sourceMappingURL=pack.d.ts.map