/**
 * Role Database Access Layer
 * @category saltcorn-data
 * @module models/form
 * @subcategory models
 */
import { AbstractForm, AdditionalButton as _AdditionalButton } from "@saltcorn/types/model-abstracts/abstract_form";
import type { GenObj } from "@saltcorn/types/common_types";
import Field from "./field.js";
import User from "./user.js";
import FieldRepeat from "./fieldrepeat.js";
import type { FieldLike, Layout, Header, Req } from "@saltcorn/types/base_types";
/**
 * Form Class
 * @category saltcorn-data
 */
declare class Form implements AbstractForm {
    fields: Array<Field | FieldRepeat>;
    errors: any;
    values: GenObj;
    action?: string;
    viewname?: string;
    layout?: Layout;
    id?: string;
    labelCols?: number;
    collapsedSummary?: string;
    formStyle: string;
    class?: string;
    methodGET: boolean;
    blurb?: string | string[];
    submitLabel?: string;
    submitButtonClass?: string;
    noSubmitButton?: boolean;
    noLabelCols?: boolean;
    additionalButtons?: Array<_AdditionalButton>;
    additionalHeaders?: Array<Header>;
    onChange?: string;
    validator?: (arg0: GenObj) => any;
    hasErrors: boolean;
    xhrSubmit: boolean;
    splitPaste: boolean;
    isOwner: boolean;
    onSubmit?: string;
    req?: Req;
    tabs?: string;
    __?: (s: string, ...args: any[]) => string;
    isWorkflow?: boolean;
    pk_name?: string;
    popup_width?: string;
    /**
     * Constructor
     * @param o
     */
    constructor(o: FormCfg);
    /**
     * @param {object} ks
     */
    hidden(...ks: string[]): void;
    /**
     * @param {boolean} [force_allow_none = false]
     */
    fill_fkey_options(force_allow_none?: boolean, optionsQuery?: any, user?: User): Promise<void>;
    /**
     * @returns {Promise<object>}
     */
    generate(): Promise<any>;
    /**
     * @type {string}
     */
    get errorSummary(): string;
    asyncValidate(v: any): Promise<{
        success: any;
    } | {
        errors: any;
    }>;
    /**
     * @param {*} v
     * @returns {object}
     */
    validate(v: any): {
        success: any;
    } | {
        errors: any;
    };
}
declare namespace Form {
    type FormCfg = {
        fields: Array<Field | FieldRepeat | FieldLike>;
        errors?: any;
        values?: any;
        action?: string;
        viewname?: string;
        layout?: Layout;
        id?: string;
        labelCols?: number;
        collapsedSummary?: string;
        formStyle?: string;
        class?: string;
        methodGET?: boolean;
        blurb?: string | string[];
        submitLabel?: string;
        submitButtonClass?: string;
        noSubmitButton?: boolean;
        noLabelCols?: boolean;
        additionalButtons?: Array<_AdditionalButton>;
        additionalHeaders?: Array<Header>;
        onChange?: string;
        validator?: (arg0: any) => any;
        xhrSubmit?: boolean;
        splitPaste?: boolean;
        isOwner?: boolean;
        onSubmit?: string;
        req?: Req;
        tabs?: any;
        validate?: any;
        isWorkflow?: boolean;
        pk_name?: string;
        __?: (s: string, ...args: any[]) => string;
    };
    type AdditionalButton = _AdditionalButton;
}
type FormCfg = Form.FormCfg;
export default Form;
//# sourceMappingURL=form.d.ts.map