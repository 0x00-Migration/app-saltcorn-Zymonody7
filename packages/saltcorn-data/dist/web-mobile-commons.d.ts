/**
 * common structures used in the server and the mobile-app package
 */
import Table from "./models/table.js";
import type Field from "./models/field.js";
import type WorkflowRun from "./models/workflow_run.js";
import type Trigger from "./models/trigger.js";
import type WorkflowStep from "./models/workflow_step.js";
import type User from "./models/user.js";
import { Req, Res } from "@saltcorn/types/base_types";
/**
 * Get extra menu
 * @param role
 * @param __ translation function
 * @returns array of extra menu items
 */
declare const get_extra_menu: (role: number, __: (str: string) => string, user?: User, locale?: string, req?: Req) => any;
/**
 * take a row from a form, and prepare it for a db update
 * needed for tabulator
 * @param table
 * @param row output parameter
 * @param id
 * @returns
 */
declare const prepare_update_row: (table: Table, row: any, id: number) => Promise<string[]>;
/**
 * take a row from a form, and prepare it for a db insert
 * needed for tabulator
 * @param row
 * @param fields
 * @returns
 */
declare const prepare_insert_row: (row: any, fields: Field[]) => Promise<any>;
/**
 * @param req express or mocked mobile requese
 * @param res express or mocked mobile response
 * @param param2 table field and fieldview
 * @returns void and writes to res
 */
declare const show_calculated_fieldview: (req: Req, res: Res, { tableName, fieldName, fieldview, }: {
    tableName: string;
    fieldName: string;
    fieldview: string;
}) => Promise<void>;
/**
 * prepare a form for a workflow step
 * @param run
 * @param trigger
 * @param step
 * @param req
 * @returns
 */
declare const getWorkflowStepUserForm: (run: WorkflowRun, trigger: Trigger, step: WorkflowStep, req: Req, res: Res) => Promise<any>;
export { get_extra_menu, prepare_update_row, prepare_insert_row, show_calculated_fieldview, getWorkflowStepUserForm, };
//# sourceMappingURL=web-mobile-commons.d.ts.map