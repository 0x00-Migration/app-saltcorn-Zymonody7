/**
 * @category saltcorn-markup
 * @module helpers
 */
/**
 * checks if x is defined
 * @param {any} x
 * @returns {boolean}
 */
declare const isdef: (x: any) => boolean;
/**
 * @param {object|string} v
 * @param {object} hdr
 * @param {boolean} force_required
 * @param {string} neutral_label
 * @returns {string}
 */
declare const select_options: (v: string | any, hdr: any, force_required?: boolean, neutral_label?: string, sort?: boolean) => Array<string>;
export type RadioGroupOpts = {
    name: string;
    options: Array<{
        label: string;
        value: string;
    } | string>;
    value: string;
    inline: boolean;
    form_name: string;
    onChange: string | undefined;
    required: boolean;
    [key: string]: any;
};
/**
 *
 * @param {object} opts
 * @param {string} opts.name
 * @param {object} [opts.options]
 * @param {string} opts.value
 * @param {object} opts.inline
 * @param {string} opts.form_name
 * @param {...*} opts.rest
 * @returns {string}
 */
declare const radio_group: ({ name, options, value, inline, form_name, onChange, required, ...rest }: RadioGroupOpts) => string;
export type CheckBoxGroupOpts = {
    name: string;
    options: Array<{
        label: string;
        value: string;
    } | string>;
    value: string;
    inline: boolean;
    form_name: string;
    onChange: string | undefined;
    [key: string]: any;
};
declare const checkbox_group: ({ name, options, value, inline, form_name, onChange, ...rest }: CheckBoxGroupOpts) => string;
export type PaginationOpts = {
    current_page: number;
    pages: number;
    get_page_link: (index: number) => string;
    trailing_ellipsis?: boolean;
    noMaxPage?: boolean;
};
/**
 * @param {object} opts
 * @param {number} opts.current_page
 * @param {number} opts.pages
 * @param {function} opts.get_page_link
 * @param {boolean} opts.trailing_ellipsis
 * @returns {string}
 */
declare const pagination: ({ current_page, pages, get_page_link, trailing_ellipsis, noMaxPage, }: PaginationOpts) => string;
export type SearchBarOpts = {
    placeHolder?: string;
    has_dropdown: boolean;
    autofocus?: boolean;
    contents: string;
    badges?: string[];
    stateField: string;
    onClick: string | undefined;
    hints?: any;
};
/**
 * @param {string} name
 * @param {object} v
 * @param {object} param2
 * @returns {string}
 */
declare const search_bar: (name: string, v: string | number, { placeHolder, has_dropdown, contents, badges, stateField, onClick, autofocus, hints, }?: SearchBarOpts | any) => string;
declare const dropdown_checkboxes: ({ btnClass, btnLabel, items, checked, onChange, }: {
    btnClass: string;
    btnLabel: string;
    items: Array<{
        label: string;
        value: string;
    } | string>;
    checked: Record<string, boolean>;
    onChange?: string;
}) => string;
declare const HelpersExports: {
    isdef: (x: any) => boolean;
    select_options: (v: string | any, hdr: any, force_required?: boolean, neutral_label?: string, sort?: boolean) => Array<string>;
    search_bar: (name: string, v: string | number, { placeHolder, has_dropdown, contents, badges, stateField, onClick, autofocus, hints, }?: SearchBarOpts | any) => string;
    pagination: ({ current_page, pages, get_page_link, trailing_ellipsis, noMaxPage, }: PaginationOpts) => string;
    radio_group: ({ name, options, value, inline, form_name, onChange, required, ...rest }: RadioGroupOpts) => string;
    checkbox_group: ({ name, options, value, inline, form_name, onChange, ...rest }: CheckBoxGroupOpts) => string;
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
export { isdef, select_options, search_bar, pagination, radio_group, checkbox_group, dropdown_checkboxes, };
export default HelpersExports;
//# sourceMappingURL=helpers.d.ts.map