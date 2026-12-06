import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { WorkflowStepCfg } from "@saltcorn/types/model-abstracts/abstract_workflow_step";
import Trigger from "./trigger.js";
import FieldRepeat from "./fieldrepeat.js";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
declare class WorkflowStep {
    id?: number;
    name: string;
    trigger_id: number;
    next_step?: string;
    only_if?: string;
    action_name: string;
    initial_step: boolean;
    configuration: any;
    /**
     * WorkflowStep constructor
     * @param {object} o
     */
    constructor(o: WorkflowStepCfg | WorkflowStep);
    static mmescape(s: string): string;
    get mmname(): string;
    get mmnext(): string | undefined;
    /**
     * @param {object} lib_in
     */
    static create(step_in: WorkflowStepCfg): Promise<WorkflowStep>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {WorkflowStep[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<WorkflowStep[]>;
    /**
     * @param {*} where
     * @returns {WorkflowStep}
     */
    static findOne(where: Where): Promise<WorkflowStep>;
    /**
     * @param {*} what
     * @returns {object}
     */
    /**
     * @returns {Promise<void>}
     */
    delete(connect_prev_next?: boolean): Promise<void>;
    static deleteForTrigger(trigger_id: number): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Row): Promise<void>;
    run(context: any, user: AbstractUser, req?: any, workflowRun?: any): Promise<any>;
    private runAction;
    static getDiagramLoopLinkBacks(steps: WorkflowStep[]): Record<string, string>;
    static generate_diagram(steps: WorkflowStep[], options?: {}): string;
    static actionSummary(step: WorkflowStep, opts?: {
        req?: any;
        trigger?: Trigger;
    }): string[] | undefined;
    static builtInActionExplainers(opts?: any): any;
    static builtInActionConfigFields(opts?: any): Promise<(FieldRepeat | {
        label: string;
        sublabel: string;
        name: string;
        type: string;
        class: string;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        required?: undefined;
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        sublabel: string;
        name: string;
        type: string;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        class?: undefined;
        required?: undefined;
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        type: string;
        required: boolean;
        sublabel: string;
        attributes: {
            options: string[];
        };
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        class?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        type: string;
        required: boolean;
        attributes: {
            options: string[];
        };
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        sublabel?: undefined;
        class?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        type: string;
        fieldview: string;
        class: string;
        default: string;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        required?: undefined;
        attributes?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        class: string;
        type: string;
        validator: (s: string, _: any, field?: {
            required: boolean;
        }) => string | undefined;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        required?: undefined;
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        type: string;
        fieldview: string;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        class?: undefined;
        required?: undefined;
        attributes?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        type: string;
        showIf: {
            wf_action_name: string;
            immediately_bg: boolean;
        };
        sublabel?: undefined;
        class?: undefined;
        required?: undefined;
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        type: string;
        required: boolean;
        class: string;
        default: string;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        attributes?: undefined;
        fieldview?: undefined;
        validator?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        type: string;
        required: boolean;
        class: string;
        attributes: {
            options: string[];
        } | undefined;
        validator: (s: string, _: any, field?: {
            required: boolean;
        }) => string | undefined;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        fieldview?: undefined;
        default?: undefined;
    } | {
        label: string;
        name: string;
        class: string;
        sublabel: string;
        type: string;
        required: boolean;
        validator: (s: string, _: any, field?: {
            required: boolean;
        }) => string | undefined;
        showIf: {
            wf_action_name: string;
            immediately_bg?: undefined;
        };
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
    } | {
        label: string;
        name: string;
        sublabel: string;
        type: string;
        required: boolean;
        class: string;
        showIf: {
            wf_action_name: string[];
            immediately_bg?: undefined;
        };
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    } | {
        label: string;
        sublabel: string;
        name: string;
        type: string;
        showIf: {
            wf_action_name: string[];
            immediately_bg?: undefined;
        };
        class?: undefined;
        required?: undefined;
        attributes?: undefined;
        fieldview?: undefined;
        default?: undefined;
        validator?: undefined;
    })[]>;
}
export default WorkflowStep;
//# sourceMappingURL=workflow_step.d.ts.map