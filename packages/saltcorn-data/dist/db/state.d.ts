/**
 * State of Saltcorn
 * Keeps cache for main objects
 * @category saltcorn-data
 * @module db/state
 * @subcategory db
 */
import { Evaluator } from "../evaluator.js";
import View from "../models/view.js";
import Trigger from "../models/trigger.js";
import Table from "../models/table.js";
import Page from "../models/page.js";
import PageGroup from "../models/page_group.js";
import Field from "../models/field.js";
import { Plugin, PluginLayout, ViewTemplate, MobileConfig, PluginRoute, Header, PluginFunction, TableProvider, FileImporter, FileExporter, ModelPattern, FieldView, Action, AuthenticationMethod, CopilotSkill, CapacitorPlugin, AuthorizeAccessKind, AuthorizeAccessViewRequest, AuthorizeAccessPageRequest, AuthorizeAccessTriggerRequest, AuthorizeAccessResult, AuthorizeAccessViewHook, AuthorizeAccessPageHook, AuthorizeAccessTriggerHook, AuthorizeAccessApiHook } from "@saltcorn/types/base_types";
import { GenObj, Type } from "@saltcorn/types/common_types";
import type { ConfigTypes, SingleConfig } from "../models/config.js";
import User from "../models/user.js";
import I18n from "i18n";
import { AbstractTable } from "@saltcorn/types/model-abstracts/abstract_table";
import { AbstractRole } from "@saltcorn/types/model-abstracts/abstract_role";
import { PushMessageHelper } from "../models/internal/push_message_helper.js";
import { UserLike } from "@saltcorn/db-common/dbtypes";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
/**
 * @param v
 */
declare const process_send: (v: any) => void;
/**
 * State Class
 * @category saltcorn-data
 */
declare class State {
    tenant: string;
    views: Array<View>;
    triggers: Array<Trigger>;
    virtual_triggers: Array<Trigger>;
    viewtemplates: Record<string, ViewTemplate>;
    modelpatterns: Record<string, ModelPattern>;
    tables: Array<Table>;
    types: Record<string, Type>;
    stashed_fieldviews: Record<string, Record<string, FieldView>>;
    pages: Array<Page>;
    page_groups: Array<PageGroup>;
    fields: Array<Field>;
    configs: ConfigTypes;
    fileviews: Record<string, FieldView>;
    actions: Record<string, Action>;
    auth_methods: Record<string, AuthenticationMethod>;
    plugins: Record<string, Plugin>;
    table_providers: Record<string, TableProvider>;
    importers: Record<string, FileImporter>;
    exporters: Record<string, FileExporter>;
    plugin_cfgs: Record<string, any>;
    plugin_locations: any;
    plugin_module_names: any;
    plugin_routes: Record<string, Array<PluginRoute>>;
    routesChangedCb?: Function;
    eventTypes: Record<string, {
        hasChannel: boolean;
        name?: string;
    }>;
    fonts: Record<string, string>;
    iconSet: Set<string>;
    layouts: Record<string, PluginLayout>;
    userLayouts: Record<string, PluginLayout & {
        config: GenObj;
    }>;
    headers: Record<string, Array<Header>>;
    assets_by_role: Record<string, Array<Header>>;
    roles: Array<AbstractRole>;
    function_context: Record<string, Function>;
    codepage_context: Record<string, unknown>;
    private _evaluator?;
    plugins_cfg_context: any;
    functions: Record<string, Function | PluginFunction>;
    keyFieldviews: Record<string, FieldView>;
    external_tables: Record<string, AbstractTable>;
    verifier: any;
    i18n: I18n.I18n;
    mobileConfig?: MobileConfig;
    logLevel: number;
    pluginManager?: any;
    codeNPMmodules: Record<string, any>;
    npm_refresh_in_progess: boolean;
    hasJoinedLogSockets: boolean;
    hasJoinedDynamicUpdateSockets: boolean;
    hasJoinedCollabSockets: boolean;
    queriesCache?: Record<string, any>;
    scVersion: string;
    waitingWorkflows?: boolean;
    keyframes: Array<string>;
    copilot_skills: Array<CopilotSkill>;
    capacitorPlugins: Array<CapacitorPlugin>;
    exchange: Record<string, Array<unknown>>;
    authorize_view_hooks: Record<string, AuthorizeAccessViewHook>;
    authorize_page_hooks: Record<string, AuthorizeAccessPageHook>;
    authorize_trigger_hooks: Record<string, AuthorizeAccessTriggerHook>;
    authorize_api_hooks: Record<string, AuthorizeAccessApiHook>;
    sendMessageToWorkers?: Function;
    mobile_push_handler: Record<string, Function>;
    pushHelper?: PushMessageHelper;
    nodeHandles: Map<string, (payload?: any) => void>;
    private oldCodePages;
    /**
     * State constructor
     * @param {string} tenant description
     */
    constructor(tenant: string);
    computeAssetsByRole(): Promise<void>;
    processSend(v: any): void;
    /**
     * Get Layout by user
     * Based on role of user
     * @param {object} user
     * @returns {object}
     */
    getLayout(user?: UserLike | AbstractUser | User): PluginLayout & {
        config: GenObj;
    };
    getLayoutPlugin(user?: UserLike): Plugin;
    getLightDarkMode(user?: AbstractUser): "dark" | "light" | "auto";
    /**
     * Get Two factor authentication policy
     * Based on role of user
     * @param {object} user
     * @returns {string}
     */
    get2FApolicy(user: AbstractUser): any;
    /**
     * Logging to console
     *
     * @param min_level
     * @param msg
     */
    log(min_level: number, ...msgs: any[]): void;
    /**
     * Get all config variables list
     * If variable is not defined that default value is used
     * @function
     * @returns {Promise<object>}
     */
    getAllConfigOrDefaults(): Promise<ConfigTypes>;
    /**
     * Returns true if key is defined in fixed_configuration for tenant
     * @param {string} key
     * @returns {boolean}
     */
    isFixedPluginConfig(plugin_name: string, key: string): boolean;
    /**
     * Returns true if key is defined in fixed_configuration for tenant
     * @param {string} key
     * @returns {boolean}
     */
    isFixedConfig(key: string): boolean;
    /**
     * Refresh State cache for all Saltcorn main objects
     * @param noSignal - Do not signal - refresh to other cluster processes.
     * @param keepUnchanged - Some members don't need rebuilding if they did not change
     */
    refresh(noSignal?: boolean, keepUnchanged?: boolean): Promise<void>;
    /**
     * Refresh config
     * @param {boolean} noSignal - Do not signal refresh to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_config(noSignal?: boolean): Promise<void>;
    ensure_has_roles(): Promise<void>;
    refresh_roles(noSignal?: boolean): Promise<void>;
    /**
     * Set a config value that will not persist into the db
     * @param key config key
     * @param value config val
     */
    refresh_ephemeral_config(key: string, value: any): void;
    refreshUserLayouts(): Promise<void>;
    refresh_userlayouts(noSignal?: boolean): Promise<void>;
    /**
     * Refresh i18n Internationalization
     * @returns {Promise<void>}
     */
    refresh_i18n(): Promise<void>;
    refresh_push_helper(): Promise<void>;
    /**
     * Refresh views
     * @param {boolean} noSignal - Do not signal refresh to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_views(noSignal?: boolean): Promise<void>;
    /**
     * Refresh triggers
     * @param {boolean} noSignal - Do not signal refresh to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_triggers(noSignal?: boolean): Promise<void>;
    /**
     * Refresh pages
     * @param {boolean} noSignal - Do not signal refresh to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_pages(noSignal?: boolean): Promise<void>;
    refresh_page_groups(noSignal?: boolean): Promise<void>;
    /**
     * Refresh tables list and table definitions (including fields) in State
     * @param {boolean} noSignal - Do not signal refresh to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_tables(noSignal?: boolean): Promise<void>;
    /**
     * Get config parameter by key
     * @param {string} key - key of config paramter
     * @param {*} [def] - default value
     * @returns {*}
     */
    getConfig(key: string, def?: any): any;
    get utcOffset(): number;
    /**
     * Get copy of config parameter (which can be safely mutated)
     * @param {string} key - key of parameter
     * @param {*} [def] - default value
     * @returns {*}
     */
    getConfigCopy(key: string, def?: any): any;
    /**
     * Set value of config parameter
     * @param key - key of parameter
     * @param value - value of parameter
     */
    setConfig(key: string, value: any): Promise<void>;
    /**
     * Delete config parameter by key
     * @param keys - key of parameter
     */
    deleteConfig(...keys: string[]): Promise<void>;
    /**
     * Find the registered importer for a file name by its extension
     * @param filename
     * @returns the importer name and importer, or undefined
     */
    importerForFile(filename: string): {
        name: string;
        importer: FileImporter;
    } | undefined;
    /**
     * Register plugin
     * @param {string} name
     * @param {object} plugin
     * @param {*} cfg
     * @param {*} location
     * @param {string} modname
     * @returns {void}
     */
    registerPlugin(name: string, plugin: Plugin, setCfg?: SingleConfig, location?: string, modname?: string): void;
    /**
     * @param kind - which authorize_* hook store to look up
     * @returns that kind's registered hooks, keyed by plugin name
     */
    private hooksFor;
    /**
     * Lets callers skip straight to their min_role fallback (no request
     * object, no dispatch) when no plugin has an opinion on this kind at all.
     * @param kind - which authorize_* hook store to check
     */
    hasAuthorizeHooks(kind: AuthorizeAccessKind): boolean;
    /**
     * Runs every authorize_* hook for this kind; the highest-priority result
     * wins (ties favor allow). Null means every hook abstained - callers then
     * fall back to their own min_role check.
     * @param kind - which authorize_* hook array to run
     * @param request - action (get/post), the target entity, state/body, req
     * @param user
     * @returns {Promise<AuthorizeAccessResult | null>}
     */
    private dispatchAuthorize;
    /**
     * Checks plugin `authorize_view` hooks. Returns null if every hook
     * abstained (or there are none) - see dispatchAuthorize.
     * @param request
     * @param user
     * @returns {Promise<AuthorizeAccessResult | null>}
     */
    authorizeView(request: AuthorizeAccessViewRequest, user: any): Promise<AuthorizeAccessResult | null>;
    /**
     * Checks plugin `authorize_page` hooks. Returns null if every hook
     * abstained (or there are none) - see dispatchAuthorize.
     * @param request
     * @param user
     * @returns {Promise<AuthorizeAccessResult | null>}
     */
    authorizePage(request: AuthorizeAccessPageRequest, user: any): Promise<AuthorizeAccessResult | null>;
    /**
     * Checks plugin `authorize_trigger` hooks. Returns null if every hook
     * abstained (or there are none) - see dispatchAuthorize.
     * @param request
     * @param user
     * @returns {Promise<AuthorizeAccessResult | null>}
     */
    authorizeTrigger(request: AuthorizeAccessTriggerRequest, user: any): Promise<AuthorizeAccessResult | null>;
    /**
     * Access decision for a plugin API route (no view/page/trigger to hang
     * authorize() off of). A hook's allow/deny always wins; role <= min_role
     * only decides if every hook abstains.
     * @param user - the acting user (or undefined/public)
     * @param opts.route - identifier of the target route/action
     * @param opts.action - "get" or "post"
     * @param opts.req - the request object, forwarded to hooks
     * @param opts.state - query/state, for action "get"
     * @param opts.body - POST body, for action "post"
     * @param role - the acting user's role_id
     * @param min_role - the route's own minimum role
     * @returns {Promise<boolean>}
     */
    authorizeApi(user: any, opts: {
        route: string;
        action: "get" | "post";
        req: any;
        state?: GenObj;
        body?: GenObj;
    }, role: number, min_role: number): Promise<boolean>;
    /**
     * Get type names
     * @type {string[]}
     */
    get type_names(): string[];
    /**
     * Add type
     * @param {object} t
     */
    addType(t: Type): void;
    /**
     * Remove plugin
     * @param {string} name
     * @param {boolean} noSignal - Do not signal removal to other cluster processes.
     * @returns {Promise<void>}
     */
    remove_plugin(name: string, noSignal?: boolean): Promise<void>;
    get eval_context(): {
        process: undefined;
    };
    /**
     * Evaluates expressions and `{{ }}` interpolations, holding the eval_context
     * and a cache of compiled expressions. Built on first use and discarded by
     * invalidate_evaluator() whenever the eval_context changes.
     */
    get evaluator(): Evaluator;
    /**
     * Drop the evaluator so the next use rebuilds it against the current
     * eval_context. Invalidating rather than rebuilding here keeps a burst of
     * registerPlugin() calls at startup to a single rebuild.
     */
    invalidate_evaluator(): void;
    /**
     * Take the config 'function_code_pages' and build the 'codepage_context' member
     * @param noSignal - Do not signal reload to other cluster processes.
     * @param keepUnchanged - When 'function_code_pages' didn't change, true skips building it again
     */
    refresh_codepages(noSignal?: boolean, keepUnchanged?: boolean): Promise<any>;
    /**
     * Reload plugins
     * @param {boolean} noSignal - Do not signal reload to other cluster processes.
     * @returns {Promise<void>}
     */
    refresh_plugins(noSignal?: boolean): Promise<void>;
    /**
     * Collect translatable strings from configuration
     * @returns {string[]}
     */
    getStringsForI18n(): any[];
    /**
     * Set the function which will be called when a message enters a room
     * @param {function} f
     */
    setRoomEmitter(f: Function): void;
    /**
     * Send a message to a room
     * @param {...*} args
     */
    emitRoom(...args: any[]): void;
    setLogEmitter(f: Function): void;
    /**
     * Send a backup-restore progress update to whoever is watching a
     * restore job. Not persisted anywhere - if no client is currently
     * connected to the job's room, the message is simply dropped.
     * @param ten
     * @param jobId
     * @param data
     * @param noMultiNodePropagate - if true, do not propagate to other nodes in multi-node setup
     */
    emitRestoreProgress(ten: string, jobId: string, data: any, noMultiNodePropagate?: boolean): void;
    /**
     * @param f Function to emit collaborative editing messages
     */
    setCollabEmitter(f: Function): void;
    /**
     * @param f Function to emit dynamic update messages triggered from run_js_code actions
     */
    setDynamicUpdateEmitter(f: Function): void;
    /**
     * @param f Function to emit backup-restore progress messages
     */
    setRestoreEmitter(f: Function): void;
    /**
     * emit a log message for the log viewer
     * @param ten
     * @param min_level
     * @param msg
     * @param noMultiNodePropagate - if true, do not propagate to other nodes in multi-node setup
     */
    emitLog(ten: string, min_level: number, msg: string, noMultiNodePropagate?: boolean): void;
    /**
     * For collaborative editing
     * @param ten
     * @param type
     * @param data
     * @param viewname - the source view name, used to scope the collab room
     * @param noMultiNodePropagate - if true, do not propagate to other nodes in multi-node setup
     */
    emitCollabMessage(ten: string, type: string, data: any, viewname: string, noMultiNodePropagate?: boolean): void;
    /**
     * For dynamic updates triggered from a run_js_code action
     * @param ten
     * @param data
     * @param userIds - array of user IDs to target specific users, null to broadcast to public (unauthenticated) users only, undefined to broadcast to authenticated users only
     * @param noMultiNodePropagate - if true, do not propagate to other nodes in multi-node setup
     */
    emitDynamicUpdate(ten: string, data: any, userIds?: number[] | null, noMultiNodePropagate?: boolean): void;
    /**
     * Registers a callback so a message sent to this id (from any node)
     * reaches this operation. Call the returned function when done.
     * @param id - unique id for this operation
     * @param onMessage - called when a message for this id arrives
     * @returns unregister function
     */
    registerNodeHandle(id: string, onMessage: (payload?: any) => void): () => void;
    /**
     * Broadcast a message to whichever node/worker has a handler registered
     * for id (see registerNodeHandle). A no-op wherever nothing is registered.
     */
    sendToNodeHandle(id: string, payload?: any): void;
    /**
     * Deliver a node-handle message on this node/worker. Called from the
     * cross-node/cross-worker message dispatcher (see serve.js).
     */
    deliverNodeHandle(id: string, payload?: any): void;
    get icons(): string[];
    get_auth_enabled_by_role(role_id: number): Record<string, boolean>;
    get pg_ts_config(): string;
    refresh_npmpkgs(noSignal?: boolean): Promise<void>;
}
/**
 * Get the state in the current tenant
 * @function
 * @returns {State}
 */
declare const getState: () => State | undefined;
/**
 * Get tenant that has another domain (not subdomain)
 * @param {string} hostname
 * @returns {object}
 */
declare const get_other_domain_tenant: (hostname: string) => string;
/**
 * Get tenant from State
 * @param {string} ten
 * @returns {object}
 */
declare const getTenant: (ten: string) => State;
declare const getApp__: () => ((s: string) => string);
declare const getReq__: () => ((s: string) => string);
declare const getRootState: () => State;
/**
 * Returns all Tenants (from State)
 */
declare const getAllTenants: () => Record<string, State>;
/**
 * Set tenant base url???
 * From my point of view it just add tenant to list of otherdomaintenant
 * @param {object} tenant_subdomain
 * @param {string} [value] - new
 */
declare const set_tenant_base_url: (tenant_subdomain: string, value?: string) => void;
/**
 * Switch to multi_tenant
 * @param {object} plugin_loader
 * @param {boolean} disableMigrate - if true then dont migrate db
 * @param {string[]} tenantList
 * @returns {Promise<void>}
 */
declare const init_multi_tenant: (plugin_loader: (s: string) => Promise<void>, disableMigrate: boolean, tenantList: string[], setupMultiNodeListener: Function) => Promise<void>;
/**
 * Add tenant to State
 * @param t
 */
declare const add_tenant: (t: string) => void;
/**
 * Restart tenant (means reload of plugins)
 * @param {object} plugin_loader
 * @returns {Promise<void>}
 */
declare const restart_tenant: (plugin_loader: Function) => Promise<void>;
/**
 * Get Process Init Time - moment when Saltcorn process was initiated
 * @returns {Date}
 */
declare const get_process_init_time: () => Date;
/**
 * State Features - Help modules figure out what features are available in core saltcorn.
 * This is necessary because modules need to work on different versions of core saltcorn
 */
declare const features: Readonly<{
    serve_static_dependencies: true;
    deep_public_plugin_serve: true;
    fieldrepeats_in_field_attributes: true;
    no_plugin_fieldview_length_check: true;
    bootstrap5: true;
    version_plugin_serve_path: true;
    prefix_or_in_queries: true;
    json_state_query: true;
    async_validate: true;
    public_user_role: 100;
    get_view_goto: true;
    table_undo: true;
    ellipsize: true;
    aggregation_query: true;
    list_builder: true;
    esm_plugins: true;
    stringify_json_fields: true;
    dynamic_auth_parameters: true;
    capacitor: true;
    capacitor_version: 7;
    workflows: true;
    metadata: true;
    multitype_fieldviews: true;
    nested_fieldrepeats: true;
    api_view_route: true;
    file_fieldviews_cfg_workflows: true;
    table_create_callback: true;
    getrows_tree_field: true;
    view_route_modal: true;
    authorize_access_hooks: true;
    navbar_set_expand: true;
}>;
export { getState, getTenant, init_multi_tenant, restart_tenant, get_other_domain_tenant, set_tenant_base_url, get_process_init_time, features, add_tenant, getAllTenants, process_send, getRootState, getApp__, getReq__, State, };
//# sourceMappingURL=state.d.ts.map