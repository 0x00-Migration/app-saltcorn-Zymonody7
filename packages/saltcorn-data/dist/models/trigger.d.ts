/**
 * Trigger Data Access Layer
 * @category saltcorn-data
 * @module models/trigger
 * @subcategory models
 */
import Table from "./table.js";
import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { TriggerCfg, AbstractTrigger } from "@saltcorn/types/model-abstracts/abstract_trigger";
import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
import User from "./user.js";
/**
 * Trigger class
 * @category saltcorn-data
 */
declare class Trigger implements AbstractTrigger {
    name?: string;
    action: string;
    description?: string;
    table_id?: number | null;
    table_name?: string;
    when_trigger: string;
    channel?: string;
    id?: number | null;
    configuration: any;
    min_role?: number;
    updated_at?: Date;
    run?: (row: Row, extraArgs?: any) => Promise<any>;
    /**
     * Trigger constructor
     * @param {object} o
     */
    constructor(o: TriggerCfg);
    /**
     * Get JSON from Trigger
     * @type {{when_trigger, configuration: any, name, description, action}}
     */
    get toJson(): any;
    /**
     * Find triggers in State cache
     * @param where - condition
     * @returns {Trigger[]}
     */
    static find(where?: Where): Trigger[];
    /**
     * Find triggers in DB
     * @param where
     * @param selectopts
     * @returns {Promise<Trigger[]>}
     */
    static findDB(where?: Where, selectopts?: SelectOptions): Promise<Trigger[]>;
    /**
     * Find all triggers
     * @returns {Promise<Trigger[]>}
     */
    static findAllWithTableName(): Promise<Trigger[]>;
    /**
     * Find one trigger in State cache
     * @param where
     * @returns {Trigger}
     */
    static findOne(where: Where): Trigger | undefined;
    static state_refresh(): Promise<void>;
    /**
     * Update trigger
     * @param id
     * @param row
     * @returns {Promise<void>}
     */
    static update(id: number, row: Row): Promise<void>;
    /**
     * Create trigger
     * @param f
     * @returns {Promise<Trigger>}
     */
    static create(f: TriggerCfg): Promise<Trigger>;
    /**
     * Delete current trigger
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    static sendEventToServer(eventType: string, channel?: string | null, user?: {}, payload?: any): Promise<void>;
    /**
     * Emit an event: run associated triggers
     * @param {*} eventType
     * @param {*} channel
     * @param {object} [userPW = {}]
     * @param {*} payload
     */
    static emitEvent(eventType: string, channel?: string | null, userPW?: User | object, payload?: any): void;
    /**
     * Run table triggers
     * @param when_trigger
     * @param table
     * @param row
     * @returns {Promise<void>}
     */
    static runTableTriggers(when_trigger: string, table: Table | null, row: Row, resultCollector?: any, user?: Row, extraArgs?: any): Promise<void>;
    /**
     * Run trigger without row
     * @param runargs
     * @returns {Promise<any>}
     */
    runWithoutRow(runargs?: any): Promise<any>;
    /**
     * Check if the trigger should halt based on the _only_if condition.
     * @param row - The current (new) row data, potentially merged with extra trigger arguments.
     * @param user - The user data.
     * @returns {boolean} - Returns true if the _only_if condition exists and evaluates to falsy.
     */
    haltOnOnlyIf(row: Row, user?: Row): boolean;
    static setRunFunctions(triggers: Array<Trigger>, table: Table | null, user?: Row): void;
    /**
     * get triggers
     * @param when_trigger
     * @param table
     * @returns {Trigger[]}
     */
    static getTableTriggers(when_trigger: string, table: Table | null, user?: Row): Trigger[];
    /**
     * get triggers
     * @param when_trigger
     * @param table
     * @returns {boolean}
     */
    static hasTableTriggers(when_trigger: string, table: Table): boolean;
    /**
     * get triggers for a table with all when options
     * @param table
     * @returns {Trigger[]}
     */
    static getAllTableTriggers(table: Table): Trigger[];
    /**
     * Trigger when options
     * @type {string[]}
     */
    static get when_options(): string[];
    /**
     * Clone page
     * @returns {Promise<Trigger>}
     */
    clone(): Promise<Trigger>;
    getTags(): Promise<Array<AbstractTag>>;
    /**
     * Full access decision: checks plugin `authorize_trigger` hooks and
     * combines with min_role. A hook's explicit allow/deny always wins;
     * only when every hook abstains does min_role decide.
     * @param user - the acting user (or undefined/public)
     * @param opts.action - "get" or "post"
     * @param opts.req - the request object, forwarded to hooks
     * @param opts.state - query/state, for action "get"
     * @param opts.body - POST body, for action "post"
     * @returns {Promise<boolean>}
     */
    authorize(user: any, opts: {
        action: "get" | "post";
        req: any;
        state?: Row;
        body?: Row;
    }): Promise<boolean>;
    static get abbreviated_actions(): {
        name: string;
        hasConfig: boolean;
        requireRow: boolean;
        disableInWorkflow: boolean;
        disableInBuilder: boolean;
        namespace: any;
    }[];
    static actionsNotRequiringRow(): string[];
    static trigger_actions({ tableTriggers, apiNeverTriggers, allTriggers, noWorkflows, onlyWorkflows, }: {
        tableTriggers?: number;
        apiNeverTriggers?: boolean;
        allTriggers?: boolean;
        noWorkflows?: boolean;
        onlyWorkflows?: boolean;
    }): string[];
    static action_explainers(): Record<string, string>;
    static action_options({ notRequireRow, tableTriggers, apiNeverTriggers, allTriggers, builtIns, builtInLabel, workflow, noMultiStep, forWorkflow, forBuilder, }: {
        notRequireRow?: boolean;
        tableTriggers?: number;
        apiNeverTriggers?: boolean;
        allTriggers?: boolean;
        builtIns?: string[];
        builtInLabel?: string;
        workflow?: boolean;
        noMultiStep?: boolean;
        forWorkflow?: boolean;
        forBuilder?: boolean;
    }): any[];
}
export default Trigger;
//# sourceMappingURL=trigger.d.ts.map