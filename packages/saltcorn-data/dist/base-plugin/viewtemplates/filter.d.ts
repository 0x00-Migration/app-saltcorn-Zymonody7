import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Layout, Column, Req, Res } from "@saltcorn/types/base_types";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    get_state_fields: () => never[];
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number | string, viewname: string, { columns, layout }: {
        columns: Column[];
        layout: Layout;
    }, state: GenObj, extra: {
        req: Req;
        res: Res;
        [key: string]: any;
    }, { distinctValuesQuery, optionsQuery }: GenObj) => Promise<string>;
    initial_config: () => Promise<{
        layout: {};
        columns: never[];
    }>;
    /**
     * @param {object} opts
     * @param {*} opts.layout
     * @returns {string[]}
     */
    getStringsForI18n({ layout }: GenObj): string[];
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
    routes: {
        run_action: (table_id: number | string, viewname: string, config: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { actionQuery }: GenObj) => Promise<any>;
    };
    queries: ({ table_id, viewname, configuration: { columns }, req, res, exttable_name, }: GenObj) => {
        optionsQuery(reftable_name: string, type: string, attributes: GenObj, whereWithExisting: GenObj, user: GenObj): Promise<any>;
        actionQuery(state: GenObj, rndid: string): Promise<any>;
        distinctValuesQuery(state: GenObj): Promise<{
            distinct_values: GenObj;
            role: any;
        }>;
    };
};
export default _default;
//# sourceMappingURL=filter.d.ts.map