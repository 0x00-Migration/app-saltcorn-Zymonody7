import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { WorkflowRunCfg } from "@saltcorn/types/model-abstracts/abstract_workflow_run";
import WorkflowStep from "./workflow_step.js";
import { FieldLike } from "@saltcorn/types/base_types";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
import { MultiNodeMutex } from "./multi_node_mutex.js";
/**
 * WorkflowRun Class
 * @category saltcorn-data
 */
declare class WorkflowRun {
    id?: number;
    trigger_id: number;
    context: any;
    wait_info?: any;
    started_at: Date;
    status_updated_at?: Date;
    started_by?: number;
    error?: string;
    session_id?: string;
    status: "Pending" | "Running" | "Finished" | "Waiting" | "Error";
    current_step: any[];
    steps?: Array<WorkflowStep>;
    step_start?: Date;
    mutex: MultiNodeMutex;
    /**
     * WorkflowRun constructor
     * @param {object} o
     */
    constructor(o: WorkflowRunCfg | WorkflowRun);
    /**
     * @param {object} lib_in
     */
    static create(run_in: WorkflowRunCfg): Promise<WorkflowRun>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {WorkflowRun[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<WorkflowRun[]>;
    /**
     * @param {*} where
     * @returns {WorkflowRun}
     */
    static findOne(where: Where, selectopts?: SelectOptions): Promise<WorkflowRun>;
    /**
     * @param {*} what
     * @returns {object}
     */
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Row): Promise<void>;
    provide_form_input(form_values: any, response_variable?: string): Promise<void>;
    get_next_step(step: WorkflowStep, user?: AbstractUser): WorkflowStep | null;
    user_allowed_to_fill_form(user: AbstractUser | undefined): boolean;
    static getResumableWorkflows(): Promise<WorkflowRun[]>;
    static runResumableWorkflows(): Promise<void>;
    get current_step_name(): any;
    createTrace(step_name: string, user?: AbstractUser): Promise<void>;
    userFormFields(step0?: WorkflowStep, user?: AbstractUser): Promise<{
        fields: FieldLike[];
        validator?: (r: Row) => any;
    }>;
    set_current_step(stepName: string): void;
    run(args: {
        user?: AbstractUser;
        interactive?: boolean;
        noNotifications?: boolean;
        api_call?: boolean;
        trace?: boolean;
        req?: any;
    }): Promise<any>;
    private runInner;
    markAsError(e: Error, step: WorkflowStep, user?: AbstractUser): Promise<void>;
    popReturnDirectives(nextUpdate?: Row): Promise<any>;
    static count(where?: Where): Promise<number>;
    static prune(): Promise<void>;
}
export default WorkflowRun;
//# sourceMappingURL=workflow_run.d.ts.map