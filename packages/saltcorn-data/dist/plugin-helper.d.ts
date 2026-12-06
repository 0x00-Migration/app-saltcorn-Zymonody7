import { ViewDisplayType } from "@saltcorn/common-code";
import View from "./models/view.js";
import Field from "./models/field.js";
import Table from "./models/table.js";
import { add_free_variables_to_joinfields } from "./models/expression.js";
import { sqlFun, sqlBinOp } from "@saltcorn/db-common/internal";
import type { Where } from "@saltcorn/db-common/internal";
import type { GenObj } from "@saltcorn/types/common_types";
import type { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
import type { FieldLike } from "@saltcorn/types/base_types";
/**
 *
 * @param {string} url0
 * @param {string} label
 * @param {boolean} [popup]
 * @param {string} [link_style = ""]
 * @param {string} [link_size = ""]
 * @param {string} [link_icon = ""]
 * @param {string} [textStyle = ""]
 * @param {string} [link_bgcol]
 * @param {string} [link_bordercol]
 * @param {string} [link_textcol]
 * @param extraClass
 * @param extraState
 * @param link_target_blank
 * @returns {button|a}
 */
declare const link_view: (url0: string, label: string, popup: boolean | string | GenObj | undefined, link_style?: string, link_size?: string, link_icon?: string, textStyle?: string, link_bgcol?: string, link_bordercol?: string, link_textcol?: string, extraClass?: string | false, extraState?: string, link_target_blank?: boolean, label_attr?: boolean, // for sorting
link_title?: string, link_class?: string, req?: GenObj, in_row_click?: boolean) => string;
/**
 * @function
 * @param {object} [state]
 * @returns {string}
 */
declare const stateToQueryString: (state: GenObj, include_id?: boolean) => string;
/**
 * @function
 * @param {Field[]} fields
 * @param mode
 * @param don't follow references to other tables (type === "Key")
 * @returns {object}
 */
declare const calcfldViewOptions: (fields: Field[], mode: string, noFollowKeys?: boolean) => {
    field_view_options: Record<string, string[]>;
    handlesTextStyle: Record<string, string[]>;
    blockDisplay: Record<string, string[]>;
};
/**
 * create viewoptions (as_text, as_link, show, ...) for fields
 * with a foreign_key to 'table' from another table
 * @param table table of the viewtemplate
 * @param viewtemplate name of the viewtemplate
 * @returns an object assigning the path (table.foreign_key->field) to viewoptions
 */
declare const calcrelViewOptions: (table: Table, viewtemplate: string) => Promise<Record<string, string[]>>;
/**
 * @function
 * @param {Field[]} fields
 * @param isEdit
 * @param nrecurse
 * @returns {Promise<object>}
 */
declare const calcfldViewConfig: (fields: Field[], isEdit: boolean, nrecurse?: number, mode?: string, req?: GenObj) => Promise<Record<string, any>>;
/**
 * search for relations where an in select to source is possible
 * @param {Table} source
 * @param {string} viewname
 * @returns
 */
declare const get_inbound_relation_opts: (source: Table, viewname: string, cache?: {
    tableIdCache: Record<number, Table>;
    tableNameCache: Record<string, Table>;
    fieldCache: Record<string, Field[]>;
}) => Promise<{
    path: string;
    views: View[];
}[]>;
/**
 * Get all relation options where source has a key to another table (refTable)
 * and refTable has a key to source.
 * Otherwise one could use a OneToOneShow from refTable.
 * @param {Table} source
 * @param {string} viewname name of the topview
 * @returns viewnames mapped to arrays of Inbound options
 */
declare const get_inbound_self_relation_opts: (source: Table, viewname: string) => Promise<{
    path: string;
    views: View[];
}[]>;
/**
 * Get all relations where a many to many relation through a join table is possible
 * @param {Table} source Top view table
 * @param {string} viewname Top view
 * @param {object} cache lookup cache for tables and views (can be null)
 * @param {string[]} path path to the current table
 * @returns an array with the relation paths and the matching views
 */
declare const get_many_to_many_relation_opts: (source: Table, viewname: string, cache: {
    tableIdCache: Record<number, Table>;
    tableNameCache: Record<string, Table>;
    fieldCache: Record<string, Field[]>;
} | null, path: string[]) => Promise<{
    path: string;
    views: View[];
}[]>;
/**
 * @function
 * @param {Table|object} table
 * @param {string} viewname
 * @returns {Promise<{link_view_opts: object[]}>}
 */
declare const get_link_view_opts: (table: Table, viewname: string, accept?: (v: View) => boolean) => Promise<{
    link_view_opts: any[];
    view_name_opts: any[];
    view_relation_opts: Record<string, any[]>;
}>;
/**
 * Get Action configuration fields
 * @param {object} action
 * @param {object} table
 * @returns {Promise<object[]>}
 */
declare const getActionConfigFields: (action: GenObj, table: Table | null, extra?: GenObj) => Promise<any[]>;
/**
 * @function
 * @param {Table|object} table - Table object
 * @param {string} viewname - view name
 * @param {object} req - Request Object
 * @param has_click_to_edit - boolean
 * @param has_align - boolean
 * @param no_fieldviews - boolean
 * @returns {Promise<object[]>}
 */
declare const field_picker_fields: ({ table, viewname, req, has_click_to_edit, has_align, no_fieldviews, has_showif, }: {
    table: Table;
    viewname: string;
    req: GenObj;
    has_click_to_edit?: boolean;
    has_align?: boolean;
    no_fieldviews?: boolean;
    has_showif?: boolean;
}) => Promise<any[]>;
/**
 * Get Child Views
 * @function
 * @param {Table|object} table
 * @param {string} viewname
 * @param nrecurse
 * @returns {Promise<object[]>}
 */
declare const get_child_views: (table: Table, viewname: string | null, nrecurse?: number) => Promise<any[]>;
/**
 * Get parent views
 * @function
 * @param {Table|object} table
 * @param {string} viewname
 * @returns {Promise<object[]>}
 */
declare const get_parent_views: (table: Table, viewname: string) => Promise<any[]>;
declare const generate_joined_query: ({ table, columns, layout, req, state, stateHash, formulas, include_fml, user, forPublic, limit, orderBy, orderDesc, joinFields, aggregations, }: {
    table: Table;
    columns?: any[];
    layout?: any;
    req?: GenObj;
    state?: GenObj;
    stateHash?: string;
    formulas?: string | string[];
    include_fml?: string;
    user?: AbstractUser;
    forPublic?: boolean;
    limit?: number;
    orderBy?: string;
    orderDesc?: boolean;
    joinFields?: GenObj;
    aggregations?: GenObj;
}) => GenObj;
/**
 * Picked fields to query
 * @function
 * @param {object[]} columns
 * @param {Field[]} fields
 * @param layout
 * @throws {InvalidConfiguration}
 * @returns {object}
 */
declare const picked_fields_to_query: (columns: any[], fields: Field[], layout: any, req: GenObj, table: Table) => {
    joinFields: Record<string, any>;
    aggregations: Record<string, any>;
};
/**
 * State fields to Query
 * @function
 * @param {object}
 * @returns {object}
 */
declare const stateFieldsToQuery: ({ state, stateHash, fields, prefix, noSortAndPaging, }: {
    state: GenObj;
    stateHash?: string;
    fields: Field[];
    prefix?: string;
    noSortAndPaging?: boolean;
}) => GenObj;
declare const stateFieldsToWhere: ({ fields, state, approximate, table, prefix, user, }: {
    fields: Field[];
    state: GenObj;
    approximate?: boolean;
    table?: Table;
    prefix?: string;
    user?: AbstractUser;
}) => Where;
/**
 * initial_config_all_fields Contract
 * @function
 * @returns {function}
 * @param isEdit
 */
declare const initial_config_all_fields: (isEdit: boolean) => ({ table_id, exttable_name, }: {
    table_id?: number;
    exttable_name?: string;
}) => Promise<any>;
/**
 * Strict Parse Int
 * @param {string} x
 * @returns {number|undefined}
 */
declare const strictParseInt: (x: string | number) => number | undefined;
/**
 * Read State
 * @param {object} state
 * @param {object[]} fields
 * @param req
 * @returns {object}
 */
declare const readState: (state: GenObj, fields: Field[], req?: GenObj) => GenObj;
/**
 * Read State Strict
 * @deprecated use Table.read_state_strict
 * @param {object} state
 * @param {object[]} fields
 * @returns {boolean|*}
 */
declare const readStateStrict: (state: GenObj, fields: Field[]) => false | GenObj;
/**
 * JSON List to external table
 * Hiiden "exttables_min_role_read" can be used to manage min role for external tables
 * @param {function} get_json_list
 * @param {object[]} fields0
 * @returns {object}
 */
declare const json_list_to_external_table: (get_json_list: Function, fields0: (Field | FieldLike)[], methods?: GenObj, tableRow?: GenObj) => GenObj;
/**
 * Run Action Column
 * @param {object} col
 * @param {object} req
 * @param {...*} rest
 * @returns {Promise<*>}
 */
declare const run_action_column: ({ col, req, ...rest }: {
    col: GenObj;
    req: GenObj;
    [key: string]: any;
}) => Promise<any>;
declare const displayType: (stateFields: {
    name: string;
    required?: boolean;
}[]) => ViewDisplayType;
declare const build_schema_data: () => Promise<any>;
/**
 *
 * @param {Relation} relation
 * @param {function} getRowVal
 */
declare const pathToState: (relation: GenObj, getRowVal: (key: string) => any) => GenObj;
/**
 * Run custom real-time collaboration events
 * @param {*} events events from the cfg of a view
 * @param {*} user
 * @param {*} actionData data to run the actions on
 * @returns an array of action results
 */
declare const runCollabEvents: (events: {
    event: string;
}[], user: AbstractUser | undefined, actionData: GenObj) => Promise<any[]>;
export { field_picker_fields, picked_fields_to_query, generate_joined_query, get_child_views, get_parent_views, stateFieldsToWhere, stateFieldsToQuery, initial_config_all_fields, calcfldViewOptions, calcrelViewOptions, get_link_view_opts, readState, readStateStrict, stateToQueryString, link_view, getActionConfigFields, calcfldViewConfig, strictParseInt, run_action_column, json_list_to_external_table, add_free_variables_to_joinfields, get_inbound_relation_opts, get_inbound_self_relation_opts, get_many_to_many_relation_opts, build_schema_data, pathToState, displayType, sqlBinOp, sqlFun, runCollabEvents, };
//# sourceMappingURL=plugin-helper.d.ts.map