/**
 * @category server
 * @module markup/expression_blurb
 * @subcategory markup
 */
import Table from "@saltcorn/data/models/table";
import { Req } from "@saltcorn/types/base_types";
/**
 * @param {string} type
 * @param {*} stored
 * @param {Table} table
 * @param {object} req
 * @returns {p[]}
 */
declare const expressionBlurb: (type: string, stored: boolean, table: Table, req: Req) => string[];
export default expressionBlurb;
//# sourceMappingURL=expression_blurb.d.ts.map