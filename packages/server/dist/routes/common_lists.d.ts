import { Req } from "@saltcorn/types/base_types";
declare const tablesList: (tables: any, req: Req, { tagId, domId, showList, filterOnTag }?: any) => Promise<string>;
/**
 * @param {object} view
 * @param {object} req
 * @returns {div}
 */
declare const view_dropdown: (view: any, req: Req, on_done_redirect_str?: any, includeRun?: any) => string;
declare const setTableRefs: (views: any) => Promise<any>;
declare const viewsList: (views: any, req: Req, { tagId, domId, showList, on_done_redirect, notable, filterOnTag }?: any) => Promise<string>;
/**
 * @param {object} page
 * @param {object} req
 * @returns {string}
 */
declare const page_dropdown: (page: any, req: Req, on_done_redirect_str?: any, includeTestRun?: any, includeRun?: any) => string;
/**
 * @param {*} rows
 * @param {*} roles
 * @param {object} req
 * @returns {div}
 */
declare const getPageList: (rows: any, roles: any, req: Req, { tagId, domId, showList, filterOnTag }?: any) => Promise<string>;
/**
 * @param {*} rows
 * @param {*} roles
 * @param {*} req
 */
declare const getPageGroupList: (rows: any, roles: any, req: Req) => string;
declare const trigger_dropdown: (trigger: any, req: Req, on_done_redirect_str?: any, includeTestRun?: any) => string;
declare const getTriggerList: (triggers: any, req: Req, { tagId, domId, showList, filterOnTag, on_done_redirect }?: any) => Promise<string>;
export { tablesList, setTableRefs, viewsList, getPageList, getPageGroupList, getTriggerList, view_dropdown, page_dropdown, trigger_dropdown, };
//# sourceMappingURL=common_lists.d.ts.map