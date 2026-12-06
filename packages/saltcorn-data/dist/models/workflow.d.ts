/**
 * view description
 * @category saltcorn-data
 * @module models/workflow
 * @subcategory models
 */
import type { AbstractWorkflow, RunResult } from "@saltcorn/types/model-abstracts/abstract_workflow";
import Form from "./form.js";
/**
 * Workflow class
 * @category saltcorn-data
 */
declare class Workflow implements AbstractWorkflow {
    steps: any[];
    onDone: (context: any) => any;
    onStepSuccess?: (step: any, context: any) => any;
    action?: string | undefined;
    __: any;
    saveURL?: string;
    onStepSave?: (step: any, context: any, formVals: any) => any;
    startAtStepURL?: (stepName: string) => string;
    autoSave?: boolean;
    previewURL?: string;
    modifyForm?: (form: Form) => void;
    /**
     * Workflow constructor
     * @param {*} o
     */
    constructor(o: WorkflowCfg);
    singleStepForm(body?: any, req?: any): Promise<RunResult | undefined>;
    prepareForm(form: Form): Promise<void>;
    /**
     * @param {object} body
     * @param {object} req
     * @returns {Promise<object>}
     */
    run(body?: any, req?: any): Promise<RunResult>;
    /**
     * @param {object} context
     * @param {number} stepIx
     * @returns {Promise<object>}
     */
    runStep(context: any, stepIx: number): Promise<RunResult>;
    /**
     * @param {object} step
     * @param {number} stepIx
     * @returns {string}
     */
    title(step: any, stepIx: number): string;
}
type WorkflowCfg = Partial<Workflow>;
export default Workflow;
//# sourceMappingURL=workflow.d.ts.map