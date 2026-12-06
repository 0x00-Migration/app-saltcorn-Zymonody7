import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Layout, Column, Req, Res } from "@saltcorn/types/base_types";
import { Row } from "@saltcorn/db-common/dbtypes";
declare const _default: {
    name: string;
    description: string;
    copilot_planning_rule: string;
    copilot_layout_rule: string;
    get_state_fields: () => {
        name: string;
        type: string;
        required: boolean;
        primary_key: boolean;
    }[];
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number | string, viewname: string, { columns, layout, page_title, page_title_formula, }: {
        columns: Column[];
        layout: Layout;
        page_title?: string;
        page_title_formula?: boolean;
    }, state: GenObj, extra: {
        req: Req;
        res: Res;
        isPreview?: boolean;
        [key: string]: any;
    }, { showQuery }: GenObj) => Promise<any>;
    runMany: (table_id: number | string, viewname: string, { columns, layout }: {
        columns: Column[];
        layout: Layout;
    }, state: GenObj, extra: {
        req: Req;
        res: Res;
        [key: string]: any;
    }, { runManyQuery }: GenObj) => Promise<{
        html: string;
        row: any;
    }[]>;
    renderRows: (table: any, viewname: string, { columns, layout }: {
        columns: Column[];
        layout: Layout;
    }, extra: {
        req: Req;
        res: Res;
        [key: string]: any;
    }, rows: Row[], state: GenObj) => Promise<any[] | "View not yet built">;
    initial_config: ({ table_id, exttable_name, }: {
        table_id?: number;
        exttable_name?: string;
    }) => Promise<any>;
    createBasicView: ({ table, viewname, template_view, template_table, all_views_created, }: GenObj) => Promise<any>;
    routes: {
        run_action: (table_id: number | string, viewname: string, { columns, layout }: {
            columns: Column[];
            layout: Layout;
        }, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { actionQuery }: GenObj) => Promise<any>;
    };
    getStringsForI18n({ layout }: {
        layout: Layout;
    }): string[];
    interpolate_title_string(table_id: number | string, title: string, state: GenObj): Promise<string>;
    queries: ({ table_id, exttable_name, name, configuration: { columns, layout }, req, res, }: GenObj) => {
        showQuery(state: GenObj): Promise<{
            rows: null;
            message: string;
        } | {
            rows: Row[];
            message: null;
        }>;
        runManyQuery(state: GenObj, { where, limit, offset, joinFieldsExtra, orderBy, orderDesc }: GenObj): Promise<Row[]>;
        actionQuery(): Promise<any>;
    };
    configCheck: (view: GenObj) => Promise<any>;
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=show.d.ts.map