import Field from "../../models/field.js";
import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req } from "@saltcorn/types/base_types";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number, viewname: string, { show_view, order_field, descending, view_to_create, create_view_display, in_card, view_decoration, initial_open_accordions, title_formula, masonry_columns, rows_per_page, hide_pagination, create_view_label, create_view_location, create_link_style, create_link_size, create_view_showif, always_create_view, include_fml, exclusion_relation, exclusion_where, empty_view, groupby, lazy_accordions, local_state, ...cols }: GenObj, state: GenObj, extraArgs: GenObj, { countRowsQuery, runManyQuery, }: {
        countRowsQuery: (state: GenObj) => Promise<number>;
        runManyQuery: (state: GenObj, qextra: GenObj, selectOpts: GenObj) => Promise<GenObj[]>;
    }) => Promise<string>;
    get_state_fields: (table_id: number, viewname: string, { show_view }: GenObj) => Promise<Field[]>;
    /** @type {boolean} */
    /**
     * @param {object} opts
     * @param {*} opts.create_view_label
     * @returns {string[]|Object[]}
     */
    getStringsForI18n({ create_view_label }: GenObj): any[];
    queries: ({ table_id, viewname, configuration: { show_view }, req, res, }: GenObj) => {
        countRowsQuery(state: GenObj): Promise<number>;
        runManyQuery(state: GenObj, qextra: GenObj, selectOpts0: GenObj): Promise<string[] | {
            html: string;
            row: any;
        }[]>;
    };
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=feed.d.ts.map