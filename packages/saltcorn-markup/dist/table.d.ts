/**
 * @category saltcorn-markup
 * @module table
 */
declare namespace TableExports {
    type HeadersParams = {
        label: string;
        key: string | Function;
        width?: string;
        align?: string;
        header_filter?: (id?: string) => string;
        row_key?: string;
        cell_class_fn?: Function;
        sortlink?: string;
    };
    type OptsParams = {
        pagination?: {
            current_page: number;
            pages: number;
            get_page_link: Function;
            noMaxPage?: boolean;
        };
        noHeader?: boolean;
        hover?: boolean;
        transpose?: boolean;
        tableClass?: string;
        tableId?: string;
        grouped?: string;
        header_filters?: boolean;
        header_filters_toggle?: boolean;
        responsiveCollapse?: boolean;
        collapse_breakpoint_px?: number;
        row_color_function?: Function;
        row_class_function?: Function;
        level_indicator?: boolean;
    };
}
type HeadersParams = TableExports.HeadersParams;
type OptsParams = TableExports.OptsParams;
declare const TableExports: (hdrs: HeadersParams[], vs: any[], opts?: OptsParams | any) => string;
export default TableExports;
//# sourceMappingURL=table.d.ts.map