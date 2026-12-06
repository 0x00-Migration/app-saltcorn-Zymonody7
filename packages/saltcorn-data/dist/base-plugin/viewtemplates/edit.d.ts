import Field from "../../models/field.js";
import Table from "../../models/table.js";
import View from "../../models/view.js";
import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req, Res } from "@saltcorn/types/base_types";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    copilot_layout_rule: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number | string, viewname: string, cfg: GenObj, state: GenObj, { res, req, isPreview, hiddenLoginDest, }: {
        res: Res;
        req: Req;
        isPreview?: boolean;
        hiddenLoginDest?: any;
    }, { editQuery }: GenObj) => Promise<any>;
    runMany: (table_id: number | string, viewname: string, { columns, layout, auto_save, split_paste, confirm_leave, enable_realtime, update_events, }: GenObj, state: GenObj, extra: any, { editManyQuery, getRowQuery, optionsQuery }: GenObj) => Promise<any[]>;
    runPost: (table_id: number | string, viewname: string, { columns, layout, fixed, view_when_done, formula_destinations, auto_save, destination_type, dest_url_formula, page_when_done, page_group_when_done, }: GenObj, state: GenObj, body: GenObj, { res, req, redirect }: {
        res: Res;
        req: Req;
        redirect?: string;
    }, { tryInsertQuery, tryUpdateQuery, tryInsertChildQuery, tryUpdateChildQuery, getRowQuery, saveFileQuery, saveFileFromContentsQuery, optionsQuery, getRowByIdQuery, }: GenObj, remote?: boolean) => Promise<void>;
    openDataStream: (tableId: number | string, viewName: string, id: any, fieldName: string, fieldView: string, user: any, configuration: GenObj, targetOpts: any) => Promise<any>;
    authorizeDataStream: (view: any, id: any, fieldName: string, user: any, targetOpts: any) => Promise<boolean>;
    get_state_fields: (table_id: number | string, viewname: string, { columns }: GenObj) => Promise<{
        name: string;
        type: string;
        primary_key: boolean;
    }[]>;
    initial_config: ({ table_id, exttable_name, }: {
        table_id?: number;
        exttable_name?: string;
    }) => Promise<any>;
    createBasicView: ({ table, viewname, template_view, template_table, all_views_created, }: GenObj) => Promise<any>;
    virtual_triggers: (table_id: number | string, viewname: string, { enable_realtime, update_events }: GenObj) => {
        when_trigger: string;
        table_id: string | number;
        run: (row: GenObj, { old_row, user }: GenObj) => Promise<void>;
    }[];
    /**
     * @param param0
     * @returns
     */
    getStringsForI18n({ layout }: GenObj): string[];
    /**
     * @param param0
     * @returns
     */
    queries: ({ table_id, name, configuration: { columns, default_state, layout, auto_save, split_paste, destination_type, fixed, confirm_leave, auto_create, delete_unchanged_auto_create, enable_realtime, update_events, }, req, res, }: GenObj) => {
        editQuery(state: GenObj, mobileReferrer: string | undefined, isPreview: boolean, hiddenLoginDest: any): Promise<string>;
        editManyQuery(state: GenObj, { limit, offset, orderBy, orderDesc, where }: GenObj): Promise<{
            table: Table;
            fields: Field[];
            rows: import("@saltcorn/db-common/dbtypes").Row[];
        }>;
        tryInsertQuery(row: GenObj): Promise<{
            error: string;
            errorObj?: Error;
        } | {
            success: import("@saltcorn/db-common/dbtypes").PrimaryKeyValue;
        }>;
        tryUpdateQuery(row: GenObj, id: any): Promise<any>;
        tryInsertChildQuery(childTableId: number | string, row: GenObj): Promise<{
            error: string;
            errorObj?: Error;
        } | {
            success: import("@saltcorn/db-common/dbtypes").PrimaryKeyValue;
        }>;
        tryUpdateChildQuery(childTableId: number | string, row: GenObj, id: any): Promise<import("@saltcorn/types/common_types").ResultMessage>;
        saveFileQuery(fieldVal: string, fieldId: number, fieldView: string, row: GenObj): Promise<string>;
        saveFileFromContentsQuery(fieldVal: string, fieldId: number, fieldView: string, row: GenObj, filename: string, encoding?: string): Promise<string>;
        getRowQuery(table_id: number | string, view_select: any, row_id: any, order_field?: string): Promise<import("@saltcorn/db-common/dbtypes").Row[]>;
        getRowByIdQuery(id: any): Promise<import("@saltcorn/db-common/dbtypes").Row | null>;
        actionQuery(): Promise<any>;
        optionsQuery(reftable_name: string, type: any, attributes: any, where: GenObj): Promise<import("@saltcorn/db-common/dbtypes").Row[]>;
        updateMatchingQuery(where: GenObj, updateVals: GenObj, repeatFields: any[], childRows: GenObj): Promise<any[] | {
            rowError: any;
            inEditError?: undefined;
            error?: undefined;
        } | {
            inEditError: any;
            rowError?: undefined;
            error?: undefined;
        } | {
            error: any;
            rowError?: undefined;
            inEditError?: undefined;
        }>;
    };
    routes: {
        run_action: (table_id: number | string, viewname: string, { columns, layout }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { actionQuery }: GenObj) => Promise<any>;
        update_matching_rows: (table_id: number | string, viewname: string, { columns, layout, fixed, view_when_done, formula_destinations, auto_save, destination_type, dest_url_formula, page_when_done, page_group_when_done, }: GenObj, body: GenObj, { req, res, redirect }: {
            req: Req;
            res: Res;
            redirect?: string;
        }, { updateMatchingQuery, getRowQuery, saveFileQuery, saveFileFromContentsQuery, optionsQuery, getRowByIdQuery, }: GenObj) => Promise<void>;
    };
    /**
     * @param table_id
     * @param title
     * @param state
     * @returns
     */
    interpolate_title_string(table_id: number | string, title: string, state: GenObj): Promise<string>;
    /**
     * @param view
     * @returns
     */
    configCheck: (view: View) => Promise<{
        errors: string[];
        warnings: string[];
    }>;
    /**
     * @param configuration
     * @returns
     */
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=edit.d.ts.map