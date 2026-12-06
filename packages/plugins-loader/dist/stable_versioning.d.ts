/**
 * version info as found in the npm registry (resembles a package.json version)
 */
export type VersionInfo = {
    engines?: {
        saltcorn?: string;
    } | string;
    [key: string]: any;
};
export type VersionInfos = {
    [version: string]: VersionInfo;
};
/**
 * check if 'pluginVersion' is supported or find the latest supported version
 * @param pluginVersion - wanted version
 * @param versionInfos - version infos from the npm registry (resembles the package.json version).
 *                            Here you'll find the engines.saltcorn property.
 * @param scVersion - optional saltcorn version (if not set it will be taken from the state)
 * @returns
 */
export declare const supportedVersion: (pluginVersion: string | undefined, versionInfos: VersionInfos, scVersion?: string) => string | null;
/**
 * check if 'pluginVersion' is supported
 * @param pluginVersion - wanted version
 * @param scEngine - version infos from the npm registry (resembles the package.json version)
 *                        Here you'll find the engines.saltcorn property.
 *                        If versionInfos is a string, it will be treated as the engines.saltcorn property.
 * @param scVersion - optional saltcorn version (if not set it will be taken from the state)
 */
export declare const isVersionSupported: (pluginVersion: string, scEngine: string | VersionInfos, scVersion?: string) => boolean;
/**
 * check if 'scVersion' fullfilles 'scEngine'
 * @param scEngine fixed version or range of saltcorn versions (e.g. ">=1.0.0")
 * @param scVersion optional saltcorn version (if not set it will be taken from the state)
 * @returns true if the saltcorn version fullfilles scEngine
 */
export declare const isEngineSatisfied: (scEngine?: string, scVersion?: string) => boolean;
/**
 * change latest to the actual version
 * @param versionInfos - version infos from the npm registry
 */
export declare const resolveLatest: (versionInfos: VersionInfos) => string;
//# sourceMappingURL=stable_versioning.d.ts.map