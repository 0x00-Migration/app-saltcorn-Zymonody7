declare function _default({ port, host, watchReaper, disableScheduler, defaultNCPUs, dev, ...appargs }?: {
    port?: number | undefined;
    host?: any;
    watchReaper: boolean;
    disableScheduler: boolean;
    defaultNCPUs: number;
    dev: boolean;
    appargs: any[];
}): Promise<void>;
export default _default;
/**
 *
 * @param  {...*} servers
 */
export function setupSocket(subdomainOffset: any, pruneSessionInterval: any, ...servers: any[]): void;
//# sourceMappingURL=serve.d.ts.map