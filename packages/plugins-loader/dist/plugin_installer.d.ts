import type { PluginObj } from "./download_utils.js";
import { PluginLoaderResult } from "@saltcorn/types/base_types";
/**
 * options for the PluginInstaller constructor
 */
export type InstallerOpts = {
    rootFolder?: string;
    reloadModule?: boolean;
    force?: boolean;
    tempRootFolder?: string;
    scVersion?: string;
    envVars?: Record<string, string>;
};
/**
 * PluginInstaller class
 */
declare class PluginInstaller {
    plugin: PluginObj;
    rootFolder: string;
    reloadModule: boolean;
    force: boolean;
    tempRootFolder: string;
    name: string;
    pluginDir: string;
    pckJsonPath: string;
    tempDir: string;
    tempPckJsonPath: string;
    scVersion?: string;
    envVars: Record<string, string>;
    constructor(plugin: PluginObj, opts?: InstallerOpts);
    static cleanPluginsDirectory(opts?: InstallerOpts): Promise<void>;
    /**
     *
     * @param {boolean} preInstall Only npm install without loading the module
     * @returns
     */
    install(preInstall?: boolean): Promise<PluginLoaderResult>;
    /**
     * Build the error to throw when loading the plugin failed twice. The first
     * error is the informative one, the second is usually a consequence of the
     * clean-up done in between, so it is only appended if it says something else.
     */
    _retryFailedError(first: any, second: any): Error;
    /**
     * remove plugin directory
     */
    remove(): Promise<void>;
    /**
     * prepare the plugin folder and npm install if needed
     * @param {*} msgs
     */
    _installHelper(msgs: string[]): Promise<any>;
    /**
     * check if the host supports the plugin and return a warning if not
     * @param pckJSON
     * @returns
     */
    _checkEngineWarning(pckJSON: any): string | null;
    /**
     * helper to prepare the plugin folder
     * @param {*} pckJSON
     * @returns
     */
    _prepPluginsFolder(pckJSON: any): Promise<boolean>;
    _ensurePluginsRootFolders(): Promise<void>;
    _isFixedVersion(): boolean;
    _versionIsInstalled(pckJSON: any): Promise<boolean>;
    _loadMainFile(pckJSON: any, reload?: boolean): Promise<any>;
    /**
     * Wrap an error thrown while executing the plugin's main file in a message
     * that says which plugin and file failed, and what went wrong inside it.
     */
    _mainFileError(e: any, mainPath: string): Error;
    _removeDependencies(tmpPckJSON: any, writeToDisk?: boolean): Promise<any>;
    _npmInstall(pckJSON: any): Promise<void>;
    _movePlugin(wasInstalled: boolean): Promise<void>;
    _dumpNodeMoules(): Promise<void>;
}
export default PluginInstaller;
//# sourceMappingURL=plugin_installer.d.ts.map