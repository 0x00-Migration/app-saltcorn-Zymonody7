/**
 * EventLog Database Access Layer
 * @category saltcorn-data
 * @module models/eventlog
 * @subcategory models
 */
import type { Where, SelectOptions } from "@saltcorn/db-common/internal";
/**
 * EventLog Class
 * @category saltcorn-data
 */
declare class EventLog {
    id?: number;
    event_type: string;
    channel?: string | null;
    occur_at: Date;
    user_id?: number | null;
    payload?: any;
    email?: string;
    /**
     * EventLog constructor
     * @param {object} o
     */
    constructor(o: EventLogCfg);
    /**
     * @param {object} where
     * @param {object} selopts
     * @returns {Promise<EventLog[]>}
     */
    static find(where: Where, selopts?: SelectOptions): Promise<EventLog[]>;
    /**
     * @param {object} where
     * @returns {Promise<EventLog>}
     */
    static findOne(where: Where): Promise<EventLog>;
    /**
     * @param {number} id
     * @returns {Promise<EventLog>}
     */
    static findOneWithUser(id: number): Promise<EventLog | null>;
    /**
     * @param {object} where
     * @returns {Promise<number>}
     */
    static count(where: Where): Promise<number>;
    /**
     * @type {string}
     */
    get reltime(): string;
    /**
     * @param {object} o
     * @returns {Promise<EventLog>}
     */
    static create(o: EventLogCfg): Promise<EventLog | void>;
    /**
     * @param {string} evType
     * @returns {boolean}
     */
    static hasTable(evType: string): boolean;
    /**
     * @param {string} evType
     * @returns {boolean}
     */
    static hasChannel(evType: string): boolean;
    get toJson(): any;
    static maintainCoreVersionLog(): Promise<void>;
}
declare namespace EventLog {
    type EventLogCfg = {
        id?: number;
        event_type: string;
        channel?: string | null;
        occur_at: Date;
        user_id?: number | null;
        payload?: any | null;
    };
}
export type EventLogCfg = EventLog.EventLogCfg;
export default EventLog;
//# sourceMappingURL=eventlog.d.ts.map