import type { Where, SelectOptions } from "@saltcorn/db-common/internal";
import type { WorkflowTraceCfg } from "@saltcorn/types/model-abstracts/abstract_workflow_trace";
/**
 * WorkflowTrace Class
 * @category saltcorn-data
 */
declare class WorkflowTrace {
    id?: number;
    run_id: number;
    context: any;
    step_name_run: string;
    wait_info?: any;
    step_started_at: Date;
    elapsed: number;
    user_id?: number;
    error?: string;
    status: "Pending" | "Running" | "Finished" | "Waiting" | "Error";
    /**
     * WorkflowTrace constructor
     * @param {object} o
     */
    constructor(o: WorkflowTraceCfg | WorkflowTrace);
    /**
     * @param {object} lib_in
     */
    static create(run_in: WorkflowTraceCfg): Promise<WorkflowTrace>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {WorkflowTrace[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<WorkflowTrace[]>;
    /**
     * @param {*} where
     * @returns {WorkflowTrace}
     */
    static findOne(where: Where): Promise<WorkflowTrace>;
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
    static count(where?: Where): Promise<number>;
}
export default WorkflowTrace;
//# sourceMappingURL=workflow_trace.d.ts.map