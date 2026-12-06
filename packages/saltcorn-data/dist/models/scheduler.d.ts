import Trigger from "./trigger.js";
/**
 * @param {string} name
 * @param {number} hours
 * @returns {Promise<Trigger[]>}
 */
declare const getDailyTriggersDueNow: (tickSeconds: number) => Array<Trigger>;
declare const getWeeklyTriggersDueNow: (tickSeconds: number) => Array<Trigger>;
declare const getCronTriggersDueNow: (tickSeconds: number) => Array<Trigger>;
/**
 * How many seconds between scheduler ticks.
 *
 * An explicitly supplied value wins, for tests and embedders. Otherwise take
 * the root tenant's configured value, which is re-read on every tick so that
 * changing it does not need a restart.
 *
 * @param explicit - tick passed to runScheduler, if any
 * @returns {number}
 */
declare const resolveTickSeconds: (explicit?: number) => number;
/**
 * @param {object} opts
 * @param {function} [opts.stop_when]
 * @param {number} [opts.number]
 * @param {boolean} opts.watchReaper
 * @param {string} opts.port
 * @param {boolean} opts.disableScheduler
 * @returns {Promise<void>}
 */
declare const runScheduler: ({ stop_when, tickSeconds, watchReaper, port, host, disableScheduler, eachTenant, auto_backup_now, take_snapshot, }?: {
    stop_when?: () => boolean;
    tickSeconds?: number;
    watchReaper?: boolean;
    port?: number;
    disableScheduler?: boolean;
    eachTenant: (f: () => Promise<any>) => Promise<void>;
} | any) => Promise<void>;
export { runScheduler, resolveTickSeconds, getDailyTriggersDueNow, getWeeklyTriggersDueNow, getCronTriggersDueNow, };
//# sourceMappingURL=scheduler.d.ts.map