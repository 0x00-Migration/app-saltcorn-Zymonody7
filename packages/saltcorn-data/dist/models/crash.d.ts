import type { PartialSome, SelectOptions, Where } from "@saltcorn/db-common/internal";
import type { Req } from "@saltcorn/types/base_types";
/**
 * Crash Class
 * @category saltcorn-data
 */
declare class Crash {
    id?: number;
    user_id?: number;
    stack: string;
    message: string;
    tenant: string;
    url: string;
    occur_at: Date;
    headers: any;
    body?: any;
    /**
     * Crash constructor
     * @param {object} o
     */
    constructor(o: CrashCfg);
    /**
     * @param {object} where
     * @param {object} selopts
     * @returns {Promise<Crash[]>}
     */
    static find(where?: Where, selopts?: SelectOptions): Promise<Array<Crash>>;
    /**
     * @param {object} where
     * @returns {Promise<Crash>}
     */
    static findOne(where: Where): Promise<Crash>;
    /**
     * @type {string}
     */
    get reltime(): string;
    /**
     * @param {object} where
     * @returns {Promise<number>}
     */
    static count(where: Where): Promise<number>;
    /**
     * @type {string}
     */
    get msg_short(): string;
    /**
     * @param {object} err
     * @param {object} [req = {}]
     * @returns {Promise<void>}
     */
    static create(err: any, req?: Partial<Req>): Promise<void>;
}
type CrashCfg = PartialSome<Crash, "stack" | "message" | "tenant" | "url" | "occur_at" | "headers">;
export default Crash;
//# sourceMappingURL=crash.d.ts.map