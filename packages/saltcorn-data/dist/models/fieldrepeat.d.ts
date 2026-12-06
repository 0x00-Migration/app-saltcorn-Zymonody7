/**
 * FieldRepeat Database Access Layer
 * @category saltcorn-data
 * @module models/fieldrepeat
 * @subcategory models
 */
import Field from "./field.js";
import { AbstractFieldRepeat } from "@saltcorn/types/model-abstracts/abstract_field";
import { SuccessMessage } from "@saltcorn/types/common_types";
import type { Layout } from "@saltcorn/types/base_types";
import type { FieldLike } from "@saltcorn/types/base_types";
import { PartialSome } from "@saltcorn/db-common/internal";
/**
 * FieldRepeat Class
 * @category saltcorn-data
 */
declare class FieldRepeat implements AbstractFieldRepeat {
    label: string;
    name: string;
    type: string;
    fields: Array<Field | FieldRepeat>;
    layout?: Layout;
    isRepeat: true;
    showIf?: any;
    fancyMenuEditor: boolean;
    metadata?: any;
    defaultNone: boolean;
    /**
     * FieldRepeat constructor
     * @param {object} o
     */
    constructor(o: FieldRepeatCfg);
    get required(): boolean;
    get attributes(): {};
    /**
     * @returns {Promise<void>}
     */
    generate(): Promise<void>;
    /**
     * @param {*} whole_rec
     * @returns {object}
     */
    validate(whole_rec: any): {
        errors: any;
    } | {
        success: any;
    };
    /**
     * @param {*} whole_rec
     * @param {*} ix
     * @returns {object}
     */
    validate_from_ix(whole_rec: any, ix: number, nameAdd?: string): SuccessMessage;
    /**
     * @type {string}
     */
    get form_name(): string;
}
type FieldRepeatCfg = Omit<PartialSome<FieldRepeat, "name" | "fields">, "fields"> & {
    fields: Array<Field | FieldRepeat | FieldLike>;
};
export default FieldRepeat;
//# sourceMappingURL=fieldrepeat.d.ts.map