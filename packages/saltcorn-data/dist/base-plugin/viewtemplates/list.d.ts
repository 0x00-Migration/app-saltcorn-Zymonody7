import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req, Res } from "@saltcorn/types/base_types";
import { Row } from "@saltcorn/db-common/dbtypes";
declare const _default: {
    name: string;
    description: string;
    copilot_planning_rule: string;
    copilot_layout_rule: string;
    copilot_generate_view_prompt: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number | string, viewname: string, { columns, layout, view_to_create, create_view_display, create_view_label, default_state, create_view_location, create_link_style, create_link_size, create_view_showif, }: GenObj, stateWithId: GenObj, extraOpts: {
        req: Req;
        res: Res;
        [key: string]: any;
        isPreview?: boolean;
    }, { listQuery }: GenObj) => Promise<string>;
    view_quantity: string;
    get_state_fields: (table_id: number | string, viewname: string, { columns }: GenObj) => Promise<GenObj[]>;
    initial_config: ({ table_id, exttable_name }: GenObj) => Promise<{
        columns: GenObj[];
        layout: {
            list_columns: boolean;
            besides: GenObj[];
        };
    }>;
    on_delete: (table_id: number | string, viewname: string, { default_state }: GenObj) => Promise<void>;
    routes: {
        run_action: (table_id: number | string, viewname: string, { columns, layout, default_state }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { getRowQuery }: GenObj) => Promise<any>;
    };
    default_state_form: ({ default_state }: GenObj) => any;
    getStringsForI18n({ columns, layout, create_view_label }: GenObj): string[];
    createBasicView: ({ table, viewname, template_view, template_table, all_views_created, }: GenObj) => Promise<any>;
    queries: ({ table_id, exttable_name, name, configuration: { columns, layout, default_state }, req, }: GenObj) => {
        listQuery(state: GenObj, stateHash: string, isPreview?: boolean): Promise<{
            rows: GenObj[];
            rowCount: any;
        }>;
        getRowQuery(id: any): Promise<Row | null>;
    };
    configCheck: (view: GenObj) => Promise<any>;
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=list.d.ts.map