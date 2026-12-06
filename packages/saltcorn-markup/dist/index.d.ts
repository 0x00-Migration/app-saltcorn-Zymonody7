declare const renderForm: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm | string, csrfToken0: string | boolean) => string, mkFormContentNoLayout: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm, errors?: any) => string, mkForm: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm, csrfToken: string | boolean, errors?: any) => string, renderFormLayout: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm) => string;
import renderBuilder from "./builder.js";
import renderWorkflow from "./workflow.js";
import mkTable from "./table.js";
import tabs from "./tabs.js";
import tags from "./tags.js";
import helpers from "./helpers.js";
declare const a: import("./types.js").TagFunction, div: import("./types.js").TagFunction, button: import("./types.js").TagFunction, hr: import("./types.js").TagFunction, i: import("./types.js").TagFunction, input: import("./types.js").TagFunction;
import { Req } from "@saltcorn/types/base_types";
declare const alert: (type: string, s: string) => string, toast: (type: string, s: string, id?: string, title?: string) => string;
/**
 * @param {string} href
 * @param {string} s
 * @returns {string}
 */
declare const link: (href: string, s: string, attributes?: any) => string;
type PostBtnOpts = {
    btnClass: string;
    onClick?: string;
    small?: boolean;
    style?: string;
    ajax?: boolean;
    reload_on_done: string;
    reload_delay?: string;
    klass: string;
    formClass?: string;
    spinner?: boolean;
    req: Req;
    confirm?: boolean;
    icon?: string;
    title?: string;
};
/**
 * @param href
 * @param s
 * @param csrfToken
 * @param opts
 * @param opts.btnClass
 * @param opts.onClick
 * @param opts.small
 * @param opts.style
 * @param opts.ajax
 * @param opts.reload_on_done
 * @param opts.reload_delay
 * @param opts.klass
 * @param opts.formClass
 * @param opts.spinner
 * @param opts.req
 * @param opts.confirm
 * @param opts.icon
 * @returns
 */
declare const post_btn: (href: string, s: string, csrfToken: string, { btnClass, onClick, small, style, ajax, reload_on_done, reload_delay, klass, formClass, spinner, req, confirm, icon, title, body, }?: PostBtnOpts | any) => string;
/**
 * Like post_btn, but never emits a <form> - for content that may be embedded
 * inside another view's own <form>. Most callers should use post_btn instead.
 * @param href
 * @param s
 * @param csrfToken
 * @param opts
 * @returns
 */
declare const post_btn_noform: (href: string, s: string, csrfToken: string, { btnClass, onClick, small, style, ajax, reload_on_done, reload_delay, klass, formClass, spinner, req, confirm, icon, title, body, }?: PostBtnOpts | any) => string;
/**
 * UI Form for Delete Item confirmation
 * @param href - href
 * @param req - Request
 * @param what- Item
 * @returns return html form
 */
declare const post_delete_btn: (href: string, req: Req, what?: string) => string;
/**
 * @param href
 * @param s
 * @param req
 * @param confirm
 * @param what
 * @returns
 */
declare const post_dropdown_item: (href: string, s: string, req: Req, confirm?: boolean, what?: string) => string;
/**
 * @param id
 * @param elems
 * @returns
 */
declare const settingsDropdown: (id: string, elems: any) => string;
/**
 * @param date
 * @param options
 * @returns
 */
declare const localeTime: (date: Date, options?: any, locale?: string) => string;
/**
 * @param date
 * @param options
 * @returns
 */
declare const localeDateTime: (date: Date, options?: any, locale?: string) => string;
/**
 * @param date
 * @param options
 * @returns
 */
declare const localeDate: (date: Date, options?: any, locale?: string) => string;
declare const badge: (col: string, lbl: string) => string;
export { mkTable, badge, renderForm, mkFormContentNoLayout, mkForm, renderFormLayout, renderWorkflow, settingsDropdown, renderBuilder, link, post_btn, post_btn_noform, post_delete_btn, post_dropdown_item, tabs, localeTime, localeDate, localeDateTime, div, a, i, button, input, hr, tags, alert, toast, helpers, };
declare const _default: {
    mkTable: (hdrs: mkTable.HeadersParams[], vs: any[], opts?: mkTable.OptsParams | any) => string;
    badge: (col: string, lbl: string) => string;
    renderForm: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm | string, csrfToken0: string | boolean) => string;
    mkFormContentNoLayout: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm, errors?: any) => string;
    mkForm: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm, csrfToken: string | boolean, errors?: any) => string;
    renderFormLayout: (form: import("@saltcorn/types/model-abstracts/abstract_form").AbstractForm) => string;
    renderWorkflow: (workflowData: any, version_tag?: string) => string;
    settingsDropdown: (id: string, elems: any) => string;
    renderBuilder: ({ options, context, action, stepName, layout, mode, version_tag, }: any, csrfToken: any) => string;
    link: (href: string, s: string, attributes?: any) => string;
    post_btn: (href: string, s: string, csrfToken: string, { btnClass, onClick, small, style, ajax, reload_on_done, reload_delay, klass, formClass, spinner, req, confirm, icon, title, body, }?: PostBtnOpts | any) => string;
    post_btn_noform: (href: string, s: string, csrfToken: string, { btnClass, onClick, small, style, ajax, reload_on_done, reload_delay, klass, formClass, spinner, req, confirm, icon, title, body, }?: PostBtnOpts | any) => string;
    post_delete_btn: (href: string, req: Req, what?: string) => string;
    post_dropdown_item: (href: string, s: string, req: Req, confirm?: boolean, what?: string) => string;
    tabs: (obj: any | any[], opts?: {
        deeplink?: boolean;
    }) => string;
    localeTime: (date: Date, options?: any, locale?: string) => string;
    localeDate: (date: Date, options?: any, locale?: string) => string;
    localeDateTime: (date: Date, options?: any, locale?: string) => string;
    div: import("./types.js").TagFunction;
    a: import("./types.js").TagFunction;
    i: import("./types.js").TagFunction;
    button: import("./types.js").TagFunction;
    input: import("./types.js").TagFunction;
    hr: import("./types.js").TagFunction;
    tags: import("./types.js").TagExports;
    alert: (type: string, s: string) => string;
    toast: (type: string, s: string, id?: string, title?: string) => string;
    helpers: {
        isdef: (x: any) => boolean;
        select_options: (v: string | any, hdr: any, force_required?: boolean, neutral_label?: string, sort?: boolean) => Array<string>;
        search_bar: (name: string, v: string | number, { placeHolder, has_dropdown, contents, badges, stateField, onClick, autofocus, hints, }?: import("./helpers.js").SearchBarOpts | any) => string;
        pagination: ({ current_page, pages, get_page_link, trailing_ellipsis, noMaxPage, }: import("./helpers.js").PaginationOpts) => string;
        radio_group: ({ name, options, value, inline, form_name, onChange, required, ...rest }: import("./helpers.js").RadioGroupOpts) => string;
        checkbox_group: ({ name, options, value, inline, form_name, onChange, ...rest }: import("./helpers.js").CheckBoxGroupOpts) => string;
        dropdown_checkboxes: ({ btnClass, btnLabel, items, checked, onChange, }: {
            btnClass: string;
            btnLabel: string;
            items: Array<{
                label: string;
                value: string;
            } | string>;
            checked: Record<string, boolean>;
            onChange?: string;
        }) => string;
    };
};
export default _default;
//# sourceMappingURL=index.d.ts.map