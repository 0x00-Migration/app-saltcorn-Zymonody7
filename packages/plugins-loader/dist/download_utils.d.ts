import { HttpsProxyAgent } from "https-proxy-agent";
/**
 * minimal shape of a plugin used by the download helpers
 */
export type PluginObj = {
    name: string;
    location: string;
    version?: string;
    source?: string;
    deploy_private_key?: string;
    [key: string]: any;
};
export declare const getFetchProxyOptions: () => {
    agent?: HttpsProxyAgent<string>;
};
export declare const downloadFromGithub: (plugin: PluginObj, rootFolder: string, pluginDir: string) => Promise<void>;
export declare const downloadFromNpm: (plugin: PluginObj, rootFolder: string, pluginDir: string, pckJson: any) => Promise<boolean>;
export declare const loadTarball: (rootFolder: string, url: string, name: string) => Promise<string>;
/**
 * Git pull or clone
 * @param plugin
 */
export declare const gitPullOrClone: (plugin: PluginObj, pluginDir: string) => Promise<void>;
export declare const MAX_TARBALL_ENTRIES = 100000;
export declare const MAX_TARBALL_BYTES: number;
export declare const exceedsTarballLimits: (entryCount: number, totalBytes: number, maxEntries?: number, maxBytes?: number) => boolean;
export declare const extractTarball: (tarFile: string, destination: string, maxEntries?: number, maxBytes?: number) => Promise<void>;
export declare const tarballExists: (rootFolder: string, plugin: PluginObj) => Promise<boolean>;
export declare const removeTarball: (rootFolder: string, plugin: PluginObj) => Promise<void>;
//# sourceMappingURL=download_utils.d.ts.map