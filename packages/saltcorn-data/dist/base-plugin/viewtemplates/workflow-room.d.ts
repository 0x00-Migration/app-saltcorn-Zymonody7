import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req, Res } from "@saltcorn/types/base_types";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number | null, viewname: string, { workflow, prev_runs }: GenObj, state: GenObj, { req, res, isPreview }: {
        req: Req;
        res: Res;
        isPreview?: boolean;
    }, { getRowQuery, updateQuery, optionsQuery }: GenObj) => Promise<string>;
    tableless: boolean;
    get_state_fields: () => never[];
    routes: {
        submit_form: (table_id: number | null, viewname: string, { workflow }: GenObj, body: GenObj, { req }: {
            req: Req;
        }) => Promise<{
            json: {
                success: string;
                eval_js: string;
            };
        }>;
        delprevrun: (table_id: number | null, viewname: string, config: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }) => Promise<void>;
    };
    /** @type {boolean} */
    noAutoTest: boolean;
    /** @returns {object[]} */
    getStringsForI18n(): never[];
    queries: ({ table_id, viewname, configuration: { columns, default_state }, req, }: GenObj) => {};
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=workflow-room.d.ts.map