import View from "./view.js";
import Table from "./table.js";
import { GenObj } from "@saltcorn/types/common_types";
/**
 * @param {object} [opts = {}]
 * @returns {Promise<Table>}
 */
declare const random_table: (opts?: GenObj) => Promise<Table>;
/**
 * Fill table row by random data
 * @param {Table} table
 * @returns {Promise<*>}
 */
declare const fill_table_row: (table: Table) => Promise<void>;
/**
 * Create View
 * @param {Table} table
 * @param {string} viewtemplate
 * @returns {Promise<View>}
 */
declare const initial_view: (table: Table, viewtemplate: string) => Promise<View>;
/**
 * Create all views
 * @param {Table} table
 * @returns {Promise<object[]>}
 */
declare const all_views: (table: Table) => Promise<{
    list: View;
    show: View;
    edit: View;
}>;
export { random_table, fill_table_row, initial_view, all_views, };
//# sourceMappingURL=random.d.ts.map