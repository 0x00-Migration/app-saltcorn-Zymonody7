/**
 * Embedded Types definition.
 *
 * More types can be added by plugin store mechanism https://store.saltcorn.com/
 * @category saltcorn-data
 * @module base-plugin/types
 * @subcategory base-plugin
 */
import PlainDate from "@saltcorn/plain-date";
import { FieldLike, Req } from "@saltcorn/types/base_types";
import type { GenObj } from "@saltcorn/types/common_types";
import Field from "models/field.js";
/**
 * string type
 * @namespace
 * @category saltcorn-data
 * @subcategory types / string
 */
declare const string: {
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: string;
    js_type: string;
    /**
     * @param {object} param
     * @returns {object}
     */
    attributes: ({ table }: any) => ({
        name: string;
        label: string;
        type: string;
        required: boolean;
        copilot_description: string;
        sublabel: string;
        attributes: {
            autofocus: boolean;
            asideNext?: undefined;
            options?: undefined;
        };
        validator?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        required: boolean;
        sublabel: string;
        attributes: {
            asideNext: boolean;
            autofocus?: undefined;
            options?: undefined;
        };
        copilot_description?: undefined;
        validator?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        required: boolean;
        sublabel: string;
        copilot_description?: undefined;
        attributes?: undefined;
        validator?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        type: string;
        label: string;
        required: boolean;
        sublabel: string;
        validator(s: any): "Not a valid Regular Expression" | undefined;
        attributes: {
            asideNext: boolean;
            autofocus?: undefined;
            options?: undefined;
        };
        copilot_description?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        sublabel: string;
        required?: undefined;
        copilot_description?: undefined;
        attributes?: undefined;
        validator?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        label: string;
        sublabel: string;
        type: string;
        attributes: {
            options: any;
            autofocus?: undefined;
            asideNext?: undefined;
        };
        required?: undefined;
        copilot_description?: undefined;
        validator?: undefined;
        input_type?: undefined;
        options?: undefined;
        showIf?: undefined;
    } | {
        name: string;
        label: string;
        sublabel: string;
        input_type: string;
        options: string[];
        showIf: {
            localizes_field: any;
        };
        type?: undefined;
        required?: undefined;
        copilot_description?: undefined;
        attributes?: undefined;
        validator?: undefined;
    })[];
    /**
     * @param {object} opts
     * @param {string|undefined} opts.options
     * @returns {boolean}
     */
    contract: ({ options }: any) => any;
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / string
     */
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        as_text: {
            isEdit: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (s: any, _req: Req, attrs?: any) => string;
        };
        preFormatted: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        code: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        monospace_block: {
            isEdit: boolean;
            configFields: ({
                name: string;
                label: string;
                sublabel: string;
                type: string;
            } | {
                name: string;
                label: string;
                type: string;
                sublabel?: undefined;
            })[];
            description: string;
            run: (s: any, _req: Req, attrs?: any) => string;
        };
        ellipsize: {
            isEdit: boolean;
            configFields: {
                name: string;
                label: string;
                type: string;
                default: number;
            }[];
            description: string;
            run: (s: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        as_link: {
            configFields: ({
                name: string;
                label: string;
                type: string;
                sublabel: string;
            } | {
                name: string;
                label: string;
                type: string;
                sublabel?: undefined;
            })[];
            description: string;
            isEdit: boolean;
            run: (s: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        img_from_url: {
            isEdit: boolean;
            description: string;
            run: (s: any, req: Req, attrs: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        as_header: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        edit: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: (field: any) => ({
                name: string;
                label: string;
                type: string;
                sublabel?: undefined;
                input_type?: undefined;
                options?: undefined;
            } | {
                name: string;
                label: string;
                sublabel: string;
                type: string;
                input_type?: undefined;
                options?: undefined;
            } | {
                name: string;
                label: string;
                input_type: string;
                options: string[];
                type?: undefined;
                sublabel?: undefined;
            })[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        fill_formula_btn: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: ({
                name: string;
                label: string;
                type: string;
                showIf?: undefined;
                default?: undefined;
                input_type?: undefined;
                options?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                showIf: {
                    make_unique: boolean;
                };
                default?: undefined;
                input_type?: undefined;
                options?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                default: number;
                showIf: {
                    make_unique: boolean;
                };
                input_type?: undefined;
                options?: undefined;
            } | {
                name: string;
                label: string;
                input_type: string;
                options: string[];
                showIf: {
                    make_unique: boolean;
                };
                type?: undefined;
                default?: undefined;
            })[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        make_unique: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: ({
                name: string;
                label: string;
                type: string;
                input_type?: undefined;
                options?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                input_type: string;
                options: string[];
                type?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                default: number;
                input_type?: undefined;
                options?: undefined;
            })[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        textarea: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: ({
                type: string;
                name: string;
                label: string;
                sublabel?: undefined;
            } | {
                name: string;
                label: string;
                sublabel: string;
                type: string;
            })[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        code_editor: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: {
                type: string;
                name: string;
                label: string;
                required: boolean;
                attributes: {
                    options: string[];
                };
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        radio_group: {
            isEdit: boolean;
            configFields: {
                type: string;
                name: string;
                label: string;
            }[];
            description: string;
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => any;
        };
        checkbox_group: {
            isEdit: boolean;
            isFilter: boolean;
            description: string;
            configFields: {
                type: string;
                name: string;
                label: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => any;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / string
         */
        password: {
            isEdit: boolean;
            configFields: ({
                name: string;
                label: string;
                type: string;
                attributes?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                attributes: {
                    options: string[];
                };
            })[];
            blockDisplay: boolean;
            description: string;
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        select_by_code: {
            type: undefined;
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: (field: GenObj) => {
                name: string;
                label: string;
                input_type: string;
                attributes: {
                    mode: string;
                    nojoins: boolean;
                };
                class: string;
                sublabel: string;
                validator(s: string): any;
            }[];
            fill_options(field: GenObj, force_allow_none: boolean, where0: GenObj, extraCtx: GenObj, optionsQuery: any, formFieldNames: string[], user: any): Promise<void>;
            run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
        };
    };
    /**
     * @param {*} v
     * @returns {string|undefined}
     */
    read: (v: any) => string | undefined;
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / string
     */
    presets: {
        /**
         * @param {object} opts
         * @param {object} opts.req
         * @returns {object}
         */
        IP: ({ req }: any) => any;
        /**
         * @param {object} opts
         * @param {object} opts.req
         * @returns {object}
         */
        SessionID: ({ req }: any) => any;
    };
    /**
     * @param {object} param
     * @returns {object|true}
     */
    validate: ({ min_length, max_length, regexp, re_invalid_error }: any) => (x: any) => true | {
        error: any;
    };
    /**
     * @param {object} param
     * @returns {object}
     */
    validate_attributes: ({ min_length, max_length, regexp }: any) => boolean;
};
/**
 * Integer type
 * @namespace
 * @category saltcorn-data
 * @subcategory types / int
 */
declare const int: {
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: string;
    js_type: string;
    /**
     * @param {object} opts
     * @param {number} opts.min
     * @param {number} opts.max
     * @returns {boolean}
     */
    contract: ({ min, max }: any) => any;
    primaryKey: {
        sql_type: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / int
     */
    distance_operators: {
        near: {
            type: string;
            name: string;
            args: any[];
        };
    };
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / int
         */
        show: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / int
         */
        edit: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        number_slider: {
            configFields: (field: Field) => {
                name: string;
                type: string;
                required: boolean;
            }[];
            isEdit: boolean;
            description: string;
            blockDisplay: boolean;
            run: (nm: any, v: any, attrs: any | undefined, cls: any, required: any, field: any) => string;
        };
        range_interval: {
            configFields: (field: Field) => {
                name: string;
                type: string;
                required: boolean;
            }[];
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            description: string;
            run: (nm: any, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        progress_bar: {
            configFields: (field: Field) => ({
                name: string;
                type: string;
                label: string;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                required: boolean;
                showIf: {
                    max_min_formula: boolean;
                    radial?: undefined;
                };
                class?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                class: string;
                showIf: {
                    max_min_formula: boolean;
                    radial?: undefined;
                };
                required?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                showIf: {
                    radial: boolean;
                    max_min_formula?: undefined;
                };
                required?: undefined;
                class?: undefined;
            })[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        heat_cell: {
            configFields: (field: Field) => ({
                name: string;
                type: string;
                label: string;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                required: boolean;
                showIf: {
                    max_min_formula: boolean;
                };
                class?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                class: string;
                showIf: {
                    max_min_formula: boolean;
                };
                required?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                required: boolean;
                attributes: {
                    options: string[];
                };
                showIf?: undefined;
                class?: undefined;
                default?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                default: number;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
                attributes?: undefined;
            })[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        above_input: {
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (nm: string, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        below_input: {
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (nm: string, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        show_star_rating: {
            description: string;
            configFields: (field: any) => {
                name: string;
                type: string;
                required: boolean;
                default: number;
            }[];
            isEdit: boolean;
            blockDisplay: boolean;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        edit_star_rating: {
            description: string;
            configFields: (field: any) => ({
                name: string;
                type: string;
                required: boolean;
                default: number;
                label?: undefined;
                sublabel?: undefined;
            } | {
                name: string;
                label: string;
                sublabel: string;
                type: string;
                required?: undefined;
                default?: undefined;
            })[];
            isEdit: boolean;
            blockDisplay: boolean;
            run: (nm: any, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        to_locale_string: {
            description: string;
            configFields: (field: any) => ({
                type: string;
                name: string;
                label: string;
                sublabel: string;
                required?: undefined;
                attributes?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                required: boolean;
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                attributes: {
                    min: number;
                    max: number;
                    options?: undefined;
                };
                required?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                attributes: {
                    min: number;
                    options?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
                required?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                required: boolean;
                showIf: {
                    style: string;
                };
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                required: boolean;
                showIf: {
                    style: string;
                };
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                showIf: {
                    style: string;
                };
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                required?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                required?: undefined;
                showIf?: undefined;
            })[];
            isEdit: boolean;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        role_select: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            fill_options: (field: any) => Promise<void>;
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        select_by_code: {
            type: undefined;
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: (field: GenObj) => {
                name: string;
                label: string;
                input_type: string;
                attributes: {
                    mode: string;
                    nojoins: boolean;
                };
                class: string;
                sublabel: string;
                validator(s: string): any;
            }[];
            fill_options(field: GenObj, force_allow_none: boolean, where0: GenObj, extraCtx: GenObj, optionsQuery: any, formFieldNames: string[], user: any): Promise<void>;
            run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
        };
    };
    /** @type {object[]}  */
    attributes: {
        name: string;
        label: string;
        type: string;
        required: boolean;
    }[];
    /**
     * @param {object} param
     * @returns {boolean}
     */
    validate_attributes: ({ min, max }: any) => boolean;
    /**
     * @param {object} v
     * @returns {object}
     */
    read: (v: any) => number | undefined;
    /**
     * @param {object} param
     * @returns {boolean}
     */
    validate: ({ min, max }: any) => (x: any) => true | {
        error: string;
    };
};
/**
 * Color Type
 * @namespace color
 * @category saltcorn-data
 * @subcategory types / color
 */
declare const color: {
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: string;
    js_type: string;
    /**
     * @returns {function}
     */
    contract: () => any;
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / color
     */
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / color
         */
        show: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / color
         */
        edit: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
    };
    /** @type {object[]} */
    attributes: never[];
    /**
     * @param {object} v
     * @returns {object}
     */
    read: (v: any) => string | undefined;
    /**
     * @returns {boolean}
     */
    validate: () => (x: any) => boolean;
};
/**
 * Float type
 * @namespace
 * @category saltcorn-data
 * @subcategory types / float
 */
declare const float: {
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: string;
    js_type: string;
    /**
     * @param {object} opts
     * @param {number} opts.min
     * @param {number} opts.max
     * @returns {function}
     */
    contract: ({ min, max }: any) => any;
    distance_operators: {
        near: {
            type: string;
            name: string;
            args: any[];
        };
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / float
     */
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / float
         */
        show: {
            isEdit: boolean;
            description: string;
            run: (s: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / float
         */
        edit: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        number_slider: {
            configFields: (field: Field) => {
                name: string;
                type: string;
                required: boolean;
            }[];
            isEdit: boolean;
            description: string;
            blockDisplay: boolean;
            run: (nm: any, v: any, attrs: any | undefined, cls: any, required: any, field: any) => string;
        };
        range_interval: {
            configFields: (field: Field) => {
                name: string;
                type: string;
                required: boolean;
            }[];
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            description: string;
            run: (nm: any, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        progress_bar: {
            configFields: (field: Field) => ({
                name: string;
                type: string;
                label: string;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                required: boolean;
                showIf: {
                    max_min_formula: boolean;
                    radial?: undefined;
                };
                class?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                class: string;
                showIf: {
                    max_min_formula: boolean;
                    radial?: undefined;
                };
                required?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                showIf: {
                    radial: boolean;
                    max_min_formula?: undefined;
                };
                required?: undefined;
                class?: undefined;
            })[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        heat_cell: {
            configFields: (field: Field) => ({
                name: string;
                type: string;
                label: string;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                required: boolean;
                showIf: {
                    max_min_formula: boolean;
                };
                class?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                label: string;
                type: string;
                class: string;
                showIf: {
                    max_min_formula: boolean;
                };
                required?: undefined;
                attributes?: undefined;
                default?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                required: boolean;
                attributes: {
                    options: string[];
                };
                showIf?: undefined;
                class?: undefined;
                default?: undefined;
            } | {
                name: string;
                type: string;
                label: string;
                default: number;
                required?: undefined;
                showIf?: undefined;
                class?: undefined;
                attributes?: undefined;
            })[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        above_input: {
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            run: (nm: string, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        below_input: {
            isEdit: boolean;
            isFilter: boolean;
            blockDisplay: boolean;
            run: (nm: string, v: any, attrs: any | undefined, cls: any, required: any, field: any, state?: any) => string;
        };
        to_locale_string: {
            description: string;
            configFields: (field: any) => ({
                type: string;
                name: string;
                label: string;
                sublabel: string;
                required?: undefined;
                attributes?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                required: boolean;
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                attributes: {
                    min: number;
                    max: number;
                    options?: undefined;
                };
                required?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                attributes: {
                    min: number;
                    options?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
                required?: undefined;
                showIf?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                required: boolean;
                showIf: {
                    style: string;
                };
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                required: boolean;
                showIf: {
                    style: string;
                };
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                sublabel?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                showIf: {
                    style: string;
                };
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                required?: undefined;
            } | {
                type: string;
                name: string;
                label: string;
                sublabel: string;
                attributes: {
                    options: string[];
                    min?: undefined;
                    max?: undefined;
                };
                required?: undefined;
                showIf?: undefined;
            })[];
            isEdit: boolean;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
    };
    /** @type {object[]} */
    attributes: {
        name: string;
        label: string;
        type: string;
        required: boolean;
    }[];
    /**
     * @param {object} v
     * @returns {number|string|undefined}
     */
    read: (v: any) => number | undefined;
    /**
     * @param {object} param
     * @returns {object|boolean}
     */
    validate: ({ min, max }: any) => (x: any) => true | {
        error: string;
    };
    /**
     * check if two float values are equal within a given precision
     * @param a
     * @param b
     * @param opts
     * @returns true or false
     */
    equals: (a: any, b: any, { decimal_places }: any) => boolean;
};
/**
 * Date type
 * @namespace
 * @category saltcorn-data
 * @subcategory types / date
 */
declare const date: {
    /**
     * check if two date values are equal
     * @param a
     * @param b
     * @returns true or false
     */
    equals: (a: any, b: any) => boolean;
    readFromDB?: ((v: any, fld: FieldLike) => Date | PlainDate | null) | undefined;
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: (opts: any) => string;
    js_type: string;
    /**
     * @returns {function}
     */
    contract: () => any;
    /** @type {object[]} */
    attributes: {
        name: string;
        label: string;
        type: string;
        sublabel: string;
    }[];
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / date
     */
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        show: {
            isEdit: boolean;
            description: string;
            run: (d: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        showDay: {
            isEdit: boolean;
            description: string;
            run: (d: any, req: Req) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        format: {
            isEdit: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
                help: {
                    topic: string;
                };
            }[];
            run: (d: any, req: Req, options: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        relative: {
            isEdit: boolean;
            description: string;
            run: (d: any, req: Req) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        yearsAgo: {
            isEdit: boolean;
            description: string;
            run: (d: any, req: Req) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        edit: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: {
                label: string;
                name: string;
                type: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / date
         */
        editDay: {
            isEdit: boolean;
            blockDisplay: boolean;
            description: string;
            configFields: {
                label: string;
                name: string;
                type: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / date
     */
    presets: {
        Now: ({ field }: any) => Date | PlainDate;
    };
    /**
     * @param {object} v
     * @param {object} attrs
     * @returns {object}
     */
    read: (v0: any, attrs: any) => any;
    /**
     * @param {object} param
     * @returns {boolean}
     */
    validate: () => (v: any) => boolean;
};
/**
 * Boolean Type
 * @namespace
 * @category saltcorn-data
 * @subcategory types / bool
 */
declare const bool: {
    /** @type {string} */
    name: string;
    description: string;
    /** @type {string} */
    sql_name: string;
    js_type: string;
    /**
     * @returns {function}
     */
    contract: () => any;
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory types / bool
     */
    fieldviews: {
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / bool
         */
        show: {
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / bool
         */
        checkboxes: {
            isEdit: boolean;
            description: string;
            run: (v: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / bool
         */
        TrueFalse: {
            isEdit: boolean;
            description: string;
            run: (v: any) => "" | "True" | "False";
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / bool
         */
        edit: {
            isEdit: boolean;
            description: string;
            configFields: ({
                name: string;
                label: string;
                type: string;
                attributes: {
                    options: string[];
                };
            } | {
                name: string;
                label: string;
                type: string;
                attributes?: undefined;
            })[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        switch: {
            isEdit: boolean;
            description: string;
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        show_with_html: {
            configFields: {
                input_type: string;
                name: string;
                label: string;
                sublabel: string;
                default: string;
                attributes: {
                    mode: string;
                };
            }[];
            isEdit: boolean;
            description: string;
            run: (v: any, req: Req, attrs?: any) => string;
        };
        /**
         * @namespace
         * @category saltcorn-data
         * @subcategory types / bool
         */
        tristate: {
            isEdit: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
        thumbs_up_down: {
            isEdit: boolean;
            description: string;
            configFields: {
                name: string;
                label: string;
                type: string;
                required: boolean;
                attributes: {
                    options: string[];
                };
            }[];
            run: (nm: any, v: any, attrs: any, cls: any, required: any, field: any) => string;
        };
    };
    /** @type {object[]} */
    attributes: never[];
    /**
     * @param {*} rec
     * @param {string} name
     * @returns {boolean|null}
     */
    readFromFormRecord: (rec: any, name: any) => boolean | null;
    /**
     * @param {object} v
     * @returns {boolean|null}
     */
    read: (v: any) => boolean | null;
    /**
     * @param {object} v
     * @returns {object}
     */
    readFromDB: (v: any) => boolean | null;
    /**
     * @param {object} v
     * @returns {object}
     */
    listAs: (v: any) => string;
    /**
     * @returns {boolean}
     */
    validate: () => (x: any) => boolean;
};
export { string, int, bool, date, float, color };
//# sourceMappingURL=types.d.ts.map