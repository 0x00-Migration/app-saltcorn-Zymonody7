/**
 * register many file change listener and do re-starts on changes
 * The listener calls process.exit() and assumes
 * that pm2 does the actual re-start.
 * @param {string[]} projectDirs package paths that should trigger re-starts.
 * @param {string[]} pluginDirs plugin paths that should trigger re-starts.
 */
export function listenForChanges(projectDirs: string[], pluginDirs: string[]): void;
/**
 * get the root directory of the saltcorn project
 * @returns {string} project root path
 */
export function getProjectRoot(): string;
/**
 * get the packages directory of the saltcorn project
 * @returns {string} packages path
 */
export function getPackagesDirectory(): string;
/**
 * get all package directories that should trigger a server re-start
 * @returns {string[]} list of paths to relevant directories
 */
export function getRelevantPackages(): string[];
/**
 * get all plugin directories that should trigger a server re-start
 * @returns {string[]} list of paths to relevant directories
 */
export function getPluginDirectories(): string[];
/**
 * close all open file watchers
 */
export function closeWatchers(): void;
export const reactPackages: {
    watchDir: string;
    buildDir: string;
}[];
//# sourceMappingURL=restart_watcher.d.ts.map