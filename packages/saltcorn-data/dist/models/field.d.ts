/**
 * Field Data Access Layer
 * @category saltcorn-data
 * @module models/field
 * @subcategory models
 */
import Table from "./table.js";
import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { GenObj, ResultMessage, Type } from "@saltcorn/types/common_types";
import type { FieldCfg, AbstractField, InputType } from "@saltcorn/types/model-abstracts/abstract_field";
import { FieldView } from "@saltcorn/types/base_types";
/**
 * Field Class
 * @category saltcorn-data
 */
declare class Field implements AbstractField {
    label: string;
    name: string;
    fieldview?: string;
    validator: (value: any, whole_rec?: Row, field?: {
        required: boolean;
    }) => boolean | string | undefined;
    showIf?: {
        [field_name: string]: string | boolean | string[];
    };
    parent_field?: string;
    postText?: string;
    class: string | string[];
    id?: number;
    default?: any;
    sublabel?: string;
    description?: string;
    copilot_description?: string;
    type?: string | Type;
    typename?: string;
    help?: {
        topic: string;
        context?: Row;
        dynContext?: string[];
    };
    options?: any;
    required: boolean;
    is_unique: boolean;
    hidden: boolean;
    disabled: boolean;
    calculated: boolean;
    primary_key: boolean;
    stored: boolean;
    expression?: string;
    sourceURL?: string;
    is_fkey: boolean;
    input_type: InputType;
    reftable_name?: string;
    tab?: string;
    reftype?: string | Type;
    refname: string;
    reftable?: Table;
    attributes: GenObj;
    table_id?: number;
    table?: Table | null;
    in_auto_save?: boolean;
    exclude_from_mobile?: boolean;
    fieldviewObj?: FieldView;
    preset_options?: string[];
    /**
     * Constructor
     * @param o
     */
    constructor(o: FieldCfg | Field);
    get isRepeat(): boolean;
    /**
     * To Json
     * @type {object}
     */
    get toJson(): any;
    /**
     * To Json
     * @type {object}
     */
    get toBuilder(): any;
    /**
     * Label 2 Name
     * @param {string} label
     * @returns {string}
     */
    static labelToName(label: string): string;
    static nameToLabel(label: string): string;
    get type_name(): string;
    /**
     * ???
     * @returns {string}
     */
    get form_name(): string;
    get fieldviews(): Record<string, FieldView>;
    static select_options_query(table_name: string, where: Where, attributes: any, extra_joinfields?: any, user?: any): Promise<any>;
    /**
     * Fills 'this.options' with values available via foreign key
     * Could be used for <options /> in a <select/> to select a user
     * @param [force_allow_none = false]
     * @param where0
     * @param extraCtx
     * @param optionsQuery remote/local query to load rows from 'reftable_name'
     * @param formFieldNames
     * @returns
     */
    fill_fkey_options(force_allow_none?: boolean, where0?: Where, extraCtx?: any, optionsQuery?: any, formFieldNames?: string[], existingValue?: any, user?: any): Promise<void>;
    /**
     * Distinct Values
     * @param {object} [req]
     * @param where
     * @returns {Promise<void>}
     */
    distinct_values(req?: any, where?: Where, only_present?: boolean): Promise<{
        label: string;
        value: string;
        jsvalue?: boolean;
    }[]>;
    /**
     * @type {string}
     */
    get on_delete_sql(): string;
    /**
     * @type {string}
     */
    get sql_type(): string;
    /**
     * @type {string}
     */
    get pretty_type(): string;
    /**
     * @type {string}
     */
    get sql_bare_type(): string;
    /**
     * @returns {Promise<any>}
     */
    generate(): Promise<any>;
    /**
     * @param {object} whole_rec
     * @returns {object}
     */
    showIfEnabled(whole_rec: any): boolean;
    get multipartFormData(): boolean;
    validate(whole_rec: GenObj, originalBody?: GenObj): ResultMessage | {};
    /**
     *
     * @param {object} where
     * @param {object} [selectopts]
     * @returns {Field[]}
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Field[]>;
    /**
     *
     * @param {object} where
     * @param {object} [selectopts]
     * @returns {Field[]}
     */
    static findCached(where?: Where): Field[];
    /**
     * @param {object} where
     * @returns {Promise<Field>}
     */
    static findOne(where: Where): Promise<Field>;
    /**
     * @returns {Promise<void>}
     */
    add_unique_constraint(): Promise<void>;
    /**
     * @returns {Promise<void>}
     */
    remove_unique_constraint(): Promise<void>;
    /**
     *
     * @param {boolean} not_null
     * @returns {Promise<void>}
     */
    toggle_not_null(not_null: boolean): Promise<void>;
    /**
     * @param {object} new_field
     * @returns {Promise<void>}
     */
    alter_sql_type(new_field: Field): Promise<void>;
    /**
     * @returns {Promise<void>}
     */
    fill_table(): void;
    set_calc_joinfields(): Promise<void>;
    /**
     * @param {object} v
     * @returns {Promise<void>}
     */
    update(v: Partial<Field> | Partial<FieldCfg>): Promise<void>;
    /**
     * @type {string}
     */
    get listKey(): any;
    /**
     * @type {object}
     */
    get presets(): {
        LoggedIn: ({ user }: {
            user: any;
        }) => boolean;
    } | null;
    /**
     * @throws {InvalidAdminAction}
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {object} table
     * @returns {Promise<void>}
     */
    enable_fkey_constraint(table: Table): Promise<void>;
    /**
     * @param fld
     * @param bare
     * @param id - optional id, if set, no '_sc_fields' entry is inserted
     * @returns
     */
    static create(fld: Field | FieldCfg, bare?: boolean, id?: string): Promise<Field>;
    /**
     * @param {function|object[]} [typeattribs]
     * @param {number} [table_id]
     * @returns {*}
     */
    static getTypeAttributes(typeattribs: Function | any, table_id?: number): any;
}
export default Field;
//# sourceMappingURL=field.d.ts.map