/**
 * @category saltcorn-data
 * @module base-plugin/fieldviews
 * @subcategory base-plugin
 */
import { GenObj } from "@saltcorn/types/common_types";
/**
 * select namespace
 * @namespace
 * @category saltcorn-data
 */
declare const select: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    description: string;
    blockDisplay: boolean;
    /**
     * @type {object[]}
     */
    configFields: () => ({
        name: string;
        label: string;
        type: string;
        sublabel: string;
        help?: undefined;
        attributes?: undefined;
        class?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        help: {
            topic: string;
        };
        attributes: {
            placeholder: string;
        };
        sublabel: string;
        class?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        class: string;
        sublabel: string;
        help?: undefined;
        attributes?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        sublabel?: undefined;
        help?: undefined;
        attributes?: undefined;
        class?: undefined;
    })[];
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
};
/**
 * select namespace
 * @namespace
 * @category saltcorn-data
 */
declare const select_from_table: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    blockDisplay: boolean;
    description: string;
    /**
     * @type {object[]}
     */
    configFields: (fld: GenObj) => Promise<({
        name: string;
        label: string;
        type: string;
        required: boolean;
        attributes: {
            options: string[];
        };
        class?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        required?: undefined;
        attributes?: undefined;
        class?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        class: string;
        sublabel: string;
        required?: undefined;
        attributes?: undefined;
    } | {
        name: string;
        label: string;
        sublabel: string;
        type: string;
        required?: undefined;
        attributes?: undefined;
        class?: undefined;
    })[]>;
    fill_options(field: GenObj, force_allow_none: boolean, where0: GenObj, extraCtx: GenObj, optionsQuery: any, formFieldNames: string[]): Promise<void>;
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
};
declare const select_by_code: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    blockDisplay: boolean;
    description: string;
    /**
     * @type {object[]}
     */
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
declare const two_level_select: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    blockDisplay: boolean;
    description: string;
    /**
     * @type {object[]}
     */
    configFields: ({ table, name }: {
        table: any;
        name: string;
    }) => Promise<({
        name: string;
        label: string;
        input_type: string;
        options: string[];
        type?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        input_type?: undefined;
        options?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        sublabel: string;
        type: string;
        input_type?: undefined;
        options?: undefined;
    })[]>;
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
};
/**
 * radio_select namespace
 * @namespace
 * @category saltcorn-data
 */
declare const radio_select: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    description: string;
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => any;
};
/**
 * select namespace
 * @namespace
 * @category saltcorn-data
 */
declare const search_or_create: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    blockDisplay: boolean;
    description: string;
    configFields: (field: GenObj) => Promise<({
        name: string;
        label: string;
        input_type: string;
        form_name: any;
        options: string[];
        type?: undefined;
        class?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        class: string;
        sublabel: string;
        input_type?: undefined;
        form_name?: undefined;
        options?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        input_type?: undefined;
        form_name?: undefined;
        options?: undefined;
        class?: undefined;
        sublabel?: undefined;
    })[]>;
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj, row?: GenObj) => string;
};
declare const search_join_field: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    blockDisplay: boolean;
    isEdit: boolean;
    isFilter: boolean;
    configFields: (field: GenObj) => Promise<{
        name: string;
        label: string;
        type: string;
        required: boolean;
        attributes: {
            options: {
                label: string;
                value: string;
            }[];
        };
    }[]>;
    run: (nm: string, v: any, attrs: GenObj | undefined, cls: string, required: boolean, field: GenObj, state?: GenObj) => string;
};
declare const select_by_view: {
    /** @type {string} */
    type: string;
    /** @type {boolean} */
    isEdit: boolean;
    description: string;
    blockDisplay: boolean;
    /**
     * @type {object[]}
     */
    configFields: (field: GenObj, modeetc?: GenObj) => Promise<({
        name: string;
        label: string;
        type: string;
        required: boolean;
        attributes: {
            options: string[];
        };
        help?: undefined;
        sublabel?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        help: {
            topic: string;
        };
        sublabel: string;
        required?: undefined;
        attributes?: undefined;
    } | {
        name: string;
        label: string;
        sublabel: string;
        type: string;
        required: boolean;
        attributes: {
            options: string[];
        };
        help?: undefined;
    } | {
        name: string;
        label: string;
        type: string;
        required?: undefined;
        attributes?: undefined;
        help?: undefined;
        sublabel?: undefined;
    })[]>;
    fill_options(field: GenObj, force_allow_none: boolean, where0: GenObj, extraCtx: GenObj, optionsQuery: any, formFieldNames: string[], user: any): Promise<void>;
    run: (nm: string, v: any, attrs: GenObj, cls: string, reqd: boolean, field: GenObj) => string;
};
export { select, select_from_table, search_or_create, radio_select, two_level_select, search_join_field, select_by_view, select_by_code, };
//# sourceMappingURL=fieldviews.d.ts.map