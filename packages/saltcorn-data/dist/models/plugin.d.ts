import { SelectOptions, Where } from "@saltcorn/db-common/internal";
import { PluginSourceType, PluginLoaderResult } from "@saltcorn/types/base_types";
import type { PluginCfg, PluginPack, AbstractPlugin } from "@saltcorn/types/model-abstracts/abstract_plugin";
/**
 * Plugin Class
 * @category saltcorn-data
 */
declare class Plugin implements AbstractPlugin {
    id?: number;
    location: string;
    name: string;
    version?: string | number;
    documentation_link?: string;
    configuration?: any;
    source: PluginSourceType;
    description?: string;
    contents?: string;
    has_theme?: boolean;
    has_auth?: boolean;
    unsafe?: boolean;
    deploy_private_key?: string;
    /**
     * Plugin constructor
     * @param {object} o
     */
    constructor(o: PluginCfg | PluginPack | Plugin);
    /**
     * Find one plugin
     * @param where - where object
     * @returns {Promise<Plugin|null|*>} return existing plugin or new plugin
     */
    static findOne(where: Where): Promise<Plugin | null>;
    /**
     * Find plugins
     * @param where - where object
     * @returns {Promise<*>} returns plugins list
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<Plugin>>;
    logUpgrade(new_version: string, old_version?: string): Promise<void>;
    /**
     * Update or Insert plugin
     * @returns {Promise<void>}
     */
    upsert(): Promise<void>;
    /**
     * Delete plugin
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * Upgrade plugin version
     * @param requirePlugin
     * @returns {Promise<void>}
     */
    upgrade_version(requirePlugin: (arg0: Plugin, arg1: boolean) => Promise<{
        version?: string;
    } | undefined>, newVersion?: string): Promise<void>;
    /**
     * List of views relay on this plugin
     * @returns {Promise<string[]>}
     */
    dependant_views(): Promise<string[]>;
    ready_for_mobile(): boolean;
    exclude_from_mobile(): boolean;
    static get_cached_plugins(): Array<Plugin>;
    static get local_store_entries_filepath(): string;
    static get local_store_entries_exists(): boolean;
    static read_local_store_entries(): Promise<any>;
    /**
     * List plugins available in store
     * @param msgs - optional packages/plugins-loader/plugin_installer.jsmessages array
     * @returns {Promise<*>}
     */
    static store_plugins_available(msgs?: Array<string>): Promise<Array<Plugin>>;
    /**
     *
     * @returns {Promise<*>}
     */
    static store_plugins_available_from_store(endpoint?: string): Promise<Array<Plugin>>;
    /**
     *
     * @param name
     * @returns {Promise<null|Plugin>}
     */
    static store_by_name(name: string, endpoint?: string): Promise<Plugin | null>;
    /**
     * check if plugin is base-plugin or sbadmin2
     * @param name
     * @returns
     */
    static is_fixed_plugin(name: string): boolean;
    /**
     * Check whether a plugin may be installed or loaded on the current tenant.
     * The root tenant may use any plugin. Subdomain tenants may only use:
     * - the fixed plugins (base-plugin, sbadmin2);
     * - git/github plugins only if the root config tenants_install_git is set;
     * - npm plugins marked safe in the store, or any plugin if the root
     *   config tenants_unsafe_plugins is set.
     * This is the single policy check shared by the install, restore, load
     * and upgrade paths.
     * @param plugin - plugin to check
     * @param allowUnsafe - allow unsafe npm plugins even without tenants_unsafe_plugins
     * @returns `{ allowed: true }` or `{ allowed: false, reason }`
     */
    static isAllowedForTenant(plugin: {
        name: string;
        location: string;
        source: PluginSourceType;
    }, allowUnsafe?: boolean): Promise<{
        allowed: boolean;
        reason?: string;
    }>;
    /**
     * Log that a plugin was skipped on the current tenant by the tenant plugin policy
     * @param plugin - skipped plugin
     * @param reason - reason from {@link isAllowedForTenant}
     */
    static logBlockedForTenant(plugin: {
        name: string;
    }, reason?: string): void;
    /**
     * Return cached engine constraint metadata for a plugin, fetching from npm if needed
     * @param plugin - plugin whose npm location is queried
     * @param forceFetch - bypass the cache and re-fetch from npm
     * @returns map of `{ version: { engines?: { saltcorn: string } } }`
     */
    static getEngineInfos(plugin: Plugin, forceFetch?: boolean): Promise<any>;
    /**
     * Check the saltcorn engine property and change the plugin version if necessary
     * @param plugin - plugin to validate; `plugin.version` may be mutated
     * @param forceFetch - bypass the engine-info cache when checking versions
     */
    static ensurePluginSupport(plugin: Plugin, forceFetch?: boolean): Promise<void>;
    /**
     * Load one plugin and register in state (without DB save)
     * @param plugin - plugin to load
     * @param force - remove the install directory and retry on registration failure
     * @param forceFetch - bypass the engine-info cache when resolving versions
     * @param reloadModule - force a fresh module load even if already cached
     * @returns PluginInstaller result (`{ plugin_module, location, … }`)
     */
    static loadPlugin(plugin: Plugin, force?: boolean, forceFetch?: boolean, reloadModule?: boolean): Promise<any>;
    /**
     * Install plugin without registering in state or saving to database
     * @param plugin - plugin to install
     * @param force - force reinstall even if already present
     * @returns PluginInstaller result (`{ plugin_module, location, version, … }`)
     */
    static requirePlugin(plugin: Plugin, force?: boolean): Promise<PluginLoaderResult>;
    /**
     * Load all plugins from the database into state
     * @param force - passed through to {@link loadPlugin} for each plugin
     * @param reloadModule - force fresh module loads for each plugin
     */
    static loadAllPlugins(force?: boolean, reloadModule?: boolean): Promise<void>;
    /**
     * Load plugin and its dependencies and save into local installation
     * @param plugin - plugin to install
     * @param force - force reinstall; retries after removing the install dir on failure
     * @param noSignalOrDB - skip database upsert and processSend signal (e.g. during restore)
     * @param __ - i18n translation function for user-facing messages
     * @param allowUnsafeOnTenantsWithoutConfigSetting - allow unsafe plugins on tenants without the global config flag
     * @param overwriteDependencies - substitute local paths for dependencies; testing only
     * @returns warning/info messages collected during install, or `undefined` if skipped
     */
    static loadAndSaveNewPlugin(plugin: Plugin, force?: boolean, noSignalOrDB?: boolean, __?: (str: string, ...args: any[]) => string, allowUnsafeOnTenantsWithoutConfigSetting?: boolean, overwriteDependencies?: Record<string, string>): Promise<string[] | undefined>;
    /**
     * When the database has another plugin version, don't override the pre-installed module
     * @param plugin - plugin whose version may be mutated
     * @param airgapedStore - content of `pre_installed_module_infos` config
     */
    private static ensureAirgapedVersion;
    /**
     * Copy auth methods with `shareWithTenants: true` from root state into current tenant state
     */
    private static reloadAuthFromRoot;
}
export default Plugin;
//# sourceMappingURL=plugin.d.ts.map