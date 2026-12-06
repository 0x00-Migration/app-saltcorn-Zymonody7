import Table from "./models/table.js";
import Field from "./models/field.js";
import type { Row } from "@saltcorn/db-common/internal";
import type { GenObj } from "@saltcorn/types/common_types";
import type { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
import { Layout, Req, Res } from "@saltcorn/types/base_types";
/**
 * @param {string} viewname
 * @param {Table|object} table
 * @param {string} action_name
 * @param {object} r
 * @param {string} colId
 * @param {string} colIdNm
 * @param {string} confirm
 * @param {number|undefined} index
 * @returns {any}
 */
declare const action_url: (viewname: string, table: Table, action_name: string, r: Row, colId: string, colIdNm: string, confirm?: boolean, colIndex?: number, runAsync?: boolean, spinner?: boolean) => string | {
    javascript: string;
};
/**
 * @param {string} url
 * @param {object} req
 * @param {object} opts
 * @param {string} opts.action_name
 * @param {string} opts.action_label
 * @param {*} opts.confirm
 * @param {*} opts.rndid
 * @param {string} opts.action_style
 * @param {number} opts.action_size
 * @param {*} opts.action_icon
 * @param {string} opts.action_bgcol
 * @param {string} opts.action_bordercol
 * @param {string} opts.action_textcol
 * @param {*} __
 * @returns {object}
 */
declare const action_link: (url: string | {
    javascript: string;
}, req: GenObj, { action_name, action_label, confirm, rndid, action_style, action_size, action_icon, action_bgcol, action_title, action_class, action_bordercol, action_textcol, spinner, block, }: {
    action_name: string;
    action_label?: string;
    confirm?: boolean;
    rndid?: string;
    action_style?: string;
    action_size?: string;
    action_icon?: string;
    action_bgcol?: string;
    action_title?: string;
    action_class?: string;
    action_bordercol?: string;
    action_textcol?: string;
    spinner?: boolean;
    block?: boolean;
}, __?: (s: string) => string, in_row_click?: boolean) => string;
/**
 * @function
 * @param {Field[]} fields
 * @returns {function}
 */
declare const get_view_link_query: (fields: Field[], view?: any) => ((r: Row) => string);
/**
 * @function
 * @param {object} opts
 * @param {string} opts.link_text
 * @param {boolean} opts.link_text_formula missing in contract
 * @param {string} [opts.link_url]
 * @param {boolean} opts.link_url_formula
 * @param {boolean} opts.link_target_blank
 * @param {Field[]} fields
 * @returns {object}
 */
declare const make_link: ({ link_text, link_text_formula, link_url, link_url_formula, link_target_blank, in_dropdown, in_modal, link_icon, icon, link_style, link_size, link_title, }: {
    link_text: string;
    link_text_formula?: boolean;
    link_url?: string;
    link_url_formula?: boolean;
    link_target_blank?: boolean;
    in_dropdown?: boolean;
    in_modal?: boolean;
    link_icon?: string;
    icon?: string;
    link_style?: string;
    link_size?: string;
    link_title?: string;
}, fields: Field[], __?: (s: string) => string, in_row_click?: boolean) => {
    label: string;
    key: (r: Row) => string;
};
/**
 * @param {string} view name of the view or a legacy relation (type:telation)
 * @param {string} relation new relation path syntax
 * @returns {object}
 */
declare const parse_view_select: (view: string, relation?: string) => any;
/**
 * @function
 * @param {object} opts
 * @param {string} opts.view
 * @param {string} opts.relation
 * @param {object} opts.view_label missing in contract
 * @param {object} opts.in_modal
 * @param {object} opts.view_label_formula
 * @param {string} [opts.link_style = ""]
 * @param {string} [opts.link_size = ""]
 * @param {string} [opts.link_icon = ""]
 * @param {string} [opts.textStyle = ""]
 * @param {string} [opts.link_bgcol]
 * @param {string} [opts.link_bordercol]
 * @param {string} [opts.link_textcol]
 * @param {Field[]} fields
 * @returns {object}
 */
declare const view_linker: ({ view, relation, view_label, in_modal, view_label_formula, link_style, link_size, link_icon, icon, textStyle, link_bgcol, link_bordercol, link_textcol, in_dropdown, extra_state_fml, link_target_blank, link_title, link_class, }: {
    view: string;
    relation?: string;
    view_label?: string;
    in_modal?: boolean;
    view_label_formula?: boolean;
    link_style?: string;
    link_size?: string;
    link_icon?: string;
    icon?: string;
    textStyle?: string;
    link_bgcol?: string;
    link_bordercol?: string;
    link_textcol?: string;
    in_dropdown?: boolean;
    extra_state_fml?: string;
    link_target_blank?: boolean;
    link_title?: string;
    link_class?: string;
}, fields: Field[], __?: (s: string) => string, isWeb?: boolean, user?: AbstractUser, targetPrefix?: string, state?: GenObj, req?: GenObj, srcViewName?: string, label_attr?: any, //for sorting
in_row_click?: boolean) => {
    label: string;
    key: (r: Row) => string;
};
declare const get_viewable_fields_from_layout: (viewname: string, statehash: string, table: Table, fields: Field[], columns: any[], isShow: boolean, req: GenObj, __: (s: string) => string, state?: GenObj, srcViewName?: string, layoutCols?: any[], viewResults?: GenObj, in_row_click?: boolean, disable_join_agg_sort?: boolean) => any[];
/**
 * @function
 * @param {string} viewname
 * @param {Table|object} table
 * @param {Field[]} fields
 * @param {object[]} columns
 * @param {boolean} isShow
 * @param {object} req
 * @param {*} __
 * @returns {object[]}
 */
declare const get_viewable_fields: (viewname: string, statehash: string, table: Table, fields: Field[], columns: any[], isShow: boolean, req: GenObj, __: (s: string) => string, state?: GenObj, srcViewName?: string, viewResults?: GenObj, in_row_click?: boolean, disable_join_agg_sort?: boolean) => any[];
declare const standardLayoutRowVisitor: (viewname: string, state: GenObj, table: Table, row: Row, req: GenObj) => {
    link(segment: any): void;
    view_link(segment: any): void;
    blank(segment: any): void;
    tabs(segment: any): void;
    action(segment: any): void;
    card(segment: any): void;
    besides(segment: any): void;
    image(segment: any): void;
    container(segment: any): void;
};
declare const standardBlockDispatch: (viewname: string, state: GenObj, table: Table, extra: {
    req: GenObj;
    [key: string]: any;
}, row: Row, in_row_click?: boolean) => {
    field({ field_name, fieldview, configuration, click_to_edit }: any): any;
    join_field(jf: any): any;
    aggregation(column: any): any;
    action(segment: any): string;
    view_link(view: any): string;
    tabs(segment: any, go: (contents: any) => string): string | false;
    blank(segment: any): any;
};
/**
 * @function
 * @param {Field[]} fields
 * @param {object} state
 * @param {boolean} [fuzzyStrings]
 * @returns {object}
 */
declare const splitUniques: (fields: Field[], state: GenObj, fuzzyStrings?: boolean) => {
    uniques: GenObj;
    nonUniques: GenObj;
};
/**
 * @param {object} table
 * @param {string} viewname
 * @param {object[]} [columns]
 * @param {object} layout0
 * @param {boolean|null} id
 * @param {object} req
 * @param {boolean} isRemote
 * @returns {Promise<Form>}
 */
declare const getForm: (table: Table, viewname: string, columns: any[], layout0: Layout, id: any, req: Req, isRemote?: boolean) => Promise<any>;
declare const transformForm: ({ form, table, req, row, res, getRowQuery, viewname, optionsQuery, state, isPreview, }: {
    form: any;
    table: Table;
    req: Req;
    row: Row | null;
    res: Res;
    getRowQuery?: (tableId: number, viewSelect: GenObj, rowId: any, orderField?: string) => Promise<Row[]>;
    viewname: string;
    optionsQuery?: GenObj;
    state?: GenObj;
    isPreview?: boolean;
}) => Promise<void>;
declare const setDateLocales: (form: {
    fields: Field[];
}, locale: string) => void;
/**
 * update viewSelect so that it looks like a normal ChildList
 */
declare const updateViewSelect: (viewSelect: GenObj) => void;
/**
 * @param {object} table
 * @param {object} req
 * @param {object} fixed
 * @returns {Promise<object>}
 */
declare const fill_presets: (table: Table | null, req: GenObj, fixed: GenObj) => Promise<GenObj>;
declare const objToQueryString: (o: GenObj | undefined) => string;
declare const edit_build_in_actions: string[];
export { get_viewable_fields, get_viewable_fields_from_layout, action_url, objToQueryString, action_link, view_linker, parse_view_select, splitUniques, getForm, fill_presets, get_view_link_query, make_link, edit_build_in_actions, standardBlockDispatch, standardLayoutRowVisitor, setDateLocales, transformForm, updateViewSelect, };
//# sourceMappingURL=viewable_fields.d.ts.map