import Crash from "./crash.js";
import EventLog from "./eventlog.js";
import Field from "./field.js";
import FieldRepeat from "./fieldrepeat.js";
import File from "./file.js";
import Form from "./form.js";
import Library from "./library.js";
import Page from "./page.js";
import PageGroup from "./page_group.js";
import Plugin from "./plugin.js";
import Role from "./role.js";
import TableConstraint from "./table_constraints.js";
import Table from "./table.js";
import Trigger from "./trigger.js";
import User from "./user.js";
import View from "./view.js";
import Workflow from "./workflow.js";
import WorkflowRun from "./workflow_run.js";
import WorkflowStep from "./workflow_step.js";
import WorkflowTrace from "./workflow_trace.js";
export { Crash, EventLog, Field, FieldRepeat, File, Form, Library, Page, PageGroup, Plugin, Role, TableConstraint, Table, Trigger, User, View, Workflow, WorkflowRun, WorkflowStep, WorkflowTrace, };
import * as configImport from "./config.js";
export declare namespace config {
    const getConfig: (key: string, def?: any) => Promise<any>, getAllConfig: () => Promise<configImport.ConfigTypes>, setConfig: (key: string, value: any) => Promise<void>, deleteConfig: (key: string) => Promise<void>, configTypes: {
        [x: string]: {
            [x: string]: any;
        };
    }, remove_from_menu: (item: {
        name: string;
        type: "View" | "Page";
    }) => Promise<void>, available_languages: {
        en: string;
        fr: string;
        de: string;
        da: string;
        es: string;
        no: string;
        sv: string;
        hi: string;
        ru: string;
        nl: string;
        pt: string;
        ar: string;
        it: string;
        zh: string;
        pl: string;
        uk: string;
        si: string;
        el: string;
        th: string;
        bn: string;
        cs: string;
        et: string;
        fil: string;
        id: string;
        ja: string;
        ko: string;
        lv: string;
        lt: string;
        ne: string;
        ro: string;
        sr: string;
        sk: string;
        sl: string;
        tr: string;
        ur: string;
        vt: string;
    }, get_latest_npm_version: (pkg: string, timeout_ms?: number) => Promise<string>, get_base_url: (req?: import("@saltcorn/types/base_types").Req) => string, save_menu_items: (menu_items: any[]) => Promise<void>, check_email_mask: (email: string) => boolean;
}
export declare namespace discovery {
    const discoverable_tables: (schema0?: string, allTables?: boolean, dbModule0?: import("@saltcorn/db-common/types").DbExportsType) => Promise<import("@saltcorn/db-common/dbtypes").Row[]>, discover_tables: (tableNames: string[], schema0?: string, dbModule0?: import("@saltcorn/db-common/types").DbExportsType) => Promise<{
        tables: Array<import("@saltcorn/types/model-abstracts/abstract_table").TablePack>;
    }>, implement_discovery: (pack: {
        tables: Array<import("@saltcorn/types/model-abstracts/abstract_table").TablePack>;
    }) => Promise<void>, get_existing_views: (schema0?: string) => Promise<import("@saltcorn/db-common/dbtypes").Row[]>, findType: (sql_name: string) => string | undefined, make_field: (c: import("@saltcorn/db-common/dbtypes").Row) => Promise<import("@saltcorn/types/model-abstracts/abstract_field").FieldCfg | undefined>, reconcile_table: (table: Table) => Promise<{
        table_name: string;
        fields: Array<{
            name: string;
            type?: string;
            status: "match" | "ghost" | "orphan";
        }>;
        ghost_count: number;
        orphan_count: number;
        match_count: number;
    }>;
}
export declare namespace email {
    const getMailTransport: () => Promise<import("nodemailer").Transporter | {
        sendMail: (mail: any) => Promise<any>;
    }>, viewToEmailHtml: (view: View, state: any, options?: {
        locale?: string;
    }) => Promise<any>, send_verification_email: (user: User, req?: any, opts?: {
        new_verification_token?: string;
    }) => Promise<boolean | any>;
}
import * as expressionImport from "./expression.js";
export declare namespace expression {
    const expressionValidator: typeof expressionImport.expressionValidator, apply_calculated_fields: typeof expressionImport.apply_calculated_fields, get_async_expression_function: typeof expressionImport.get_async_expression_function, get_expression_function: typeof expressionImport.get_expression_function, eval_expression: typeof expressionImport.eval_expression, recalculate_for_stored: (table: Table, where?: import("@saltcorn/db-common/dbtypes").Where) => Promise<void>, transform_for_async: typeof expressionImport.transform_for_async, apply_calculated_fields_stored: (row: import("@saltcorn/db-common/dbtypes").Row, fields: Array<Field>, table: Table, user?: any) => Promise<import("@saltcorn/db-common/dbtypes").Row>, jsexprToWhere: typeof expressionImport.jsexprToWhere;
}
export declare namespace layout {
    const eachView: (layout: import("@saltcorn/types/base_types").Layout, f: any, state?: any) => Promise<void>, getViews: (layout: import("@saltcorn/types/base_types").Layout) => Promise<any[]>, traverse: (layout: import("@saltcorn/types/base_types").Layout, visitors: {
        [key: string]: (segment: any, isLazy?: boolean) => any;
    }) => Promise<void>, traverseSync: (layout: import("@saltcorn/types/base_types").Layout, visitors: {
        [key: string]: (segment: any, isLazy?: boolean) => any;
    } | Function) => void, getStringsForI18n: (layout: import("@saltcorn/types/base_types").Layout) => string[], translateLayout: (layout: import("@saltcorn/types/base_types").Layout, locale: string) => void;
}
export declare namespace random {
    const random_table: (opts?: import("@saltcorn/types/common_types").GenObj) => Promise<Table>, fill_table_row: (table: Table) => Promise<void>, initial_view: (table: Table, viewtemplate: string) => Promise<View>, all_views: (table: Table) => Promise<{
        list: View;
        show: View;
        edit: View;
    }>;
}
import * as schedulerImport from "./scheduler.js";
export declare namespace scheduler {
    const runScheduler: typeof schedulerImport;
}
//# sourceMappingURL=index.d.ts.map