import Table from "./table.js";
import Field from "./field.js";
import moment from "moment";
import { AggregationOptions, JoinFields, Row, Where } from "@saltcorn/db-common/internal";
import { PluginFunction } from "@saltcorn/types/base_types";
import { GenObj } from "@saltcorn/db-common/types";
/**
 * @param {string} s
 * @returns {boolean|void}
 */
declare function expressionValidator(s: string, loc?: any): true | string;
declare function identifiersInCodepage(s: string): Set<string>;
declare function expressionChecker(s: string, prefix: string, errors: string[]): void;
/**
 * @param {string} expression
 * @throws {Error}
 * @returns {string}
 */
declare function jsexprToSQL(expression: string, extraCtx?: any): String;
declare const today: (offset?: number | {
    startOf: moment.unitOfTime.StartOf;
} | {
    endOf: moment.unitOfTime.StartOf;
}) => string;
/**
 * @param {string} expression
 * @throws {Error}
 * @returns {object}
 */
declare function jsexprToWhere(expression: string, extraCtx?: any, fields?: Field[]): Where;
declare function freeVariablesInInterpolation(interpString: string | undefined): Set<string>;
declare function freeVariables(expression: string | undefined): Set<string>;
/**
 * Add free variables to aggregations
 * @param freeVars
 * @param joinFields
 * @param fields
 */
declare const add_free_variables_to_aggregations: (freeVars: Set<string>, aggregations: {
    [nm: string]: AggregationOptions;
}, table: Table) => void;
/**
 * Add free variables to join fields
 * @param freeVars
 * @param joinFields
 * @param fields
 */
declare const add_free_variables_to_joinfields: (freeVars: Set<string>, joinFields: JoinFields, fields: Field[]) => void;
/**
 * @param {string} expression
 * @param {object[]} statefuns
 * @returns {object}
 */
declare function transform_for_async(expression: string, statefuns: Record<string, Function | PluginFunction>): {
    isAsync: boolean;
    expr_string: string;
};
/**
 * @param {string} expression
 * @param {object[]} fields
 * @returns {any}
 */
declare function get_expression_function(expression: string, fields: Array<Field>): Function;
/**
 * Evaluate a JavaScript expression in the context of a row.
 * @param {string} expression - The JavaScript expression to evaluate.
 * @param {object} row - The current row data, whose fields are destructured as variables.
 * @param {object} user - The current user object, available as `user` in the expression.
 * @param {string} errorLocation - Optional label included in error messages to identify where the expression was used.
 * @returns {any} - The result of evaluating the expression.
 */
declare function eval_expression(expression: string | undefined, row?: any, user?: any, errorLocation?: string): any;
/**
 * @param {string} expression
 * @param {object[]} fields
 * @returns {any}
 */
declare function eval_statements(expression: string, context: GenObj, errorLocation?: string): Promise<any>;
/**
 * @param {string} expression
 * @param {object[]} fields
 * @param {object} [extraContext = {}]
 * @returns {any}
 */
declare function get_async_expression_function(expression: string, fields: Array<Field | string | {
    name: string;
}>, extraContext?: {}): Function;
/**
 * @param {object[]} rows
 * @param {object[]} fields
 * @returns {object[]}
 */
declare function apply_calculated_fields(rows: Array<Row>, fields: Array<Field>, ignore_errors?: boolean): Array<Row>;
/**
 * @param {*} row
 * @param {*} fields
 * @returns {Promise<any>}
 */
declare const apply_calculated_fields_stored: (row: Row, fields: Array<Field>, table: Table, user?: any) => Promise<Row>;
/**
 * Recalculate calculated columns that are stored in db
 * @param {object} table - table object
 * @returns {Promise<void>}
 */
declare const recalculate_for_stored: (table: Table, where?: Where) => Promise<void>;
declare function removeComments(str: string): string;
/**
 * Translate an ownership formula to a PostgreSQL RLS USING expression by
 * recursively transpiling the acorn AST to SQL. Returns null for any JS
 * construct that has no direct SQL equivalent (function calls, template
 * literals, etc.), which causes the caller to fall back to disabling RLS.
 *
 * Magic variable bindings:
 *   user.X  → (SELECT "X" FROM "users" WHERE "id" = curUserId)
 *   row.X   → "X"  (column reference — RLS evaluates per-row implicitly)
 *   id      → "id"
 *   a.b (FK traversal, needs fields)
 *             → "a" IN (SELECT "id" FROM reftable WHERE "b" = curUserId)
 */
declare function formulaToRlsUsing(formula: string, schema: string, fields?: any[]): string | null;
export { expressionValidator, expressionChecker, apply_calculated_fields, get_async_expression_function, get_expression_function, eval_expression, eval_statements, recalculate_for_stored, transform_for_async, apply_calculated_fields_stored, jsexprToWhere, jsexprToSQL, freeVariables, freeVariablesInInterpolation, add_free_variables_to_joinfields, add_free_variables_to_aggregations, removeComments, today, identifiersInCodepage, formulaToRlsUsing, };
//# sourceMappingURL=expression.d.ts.map