import Table from "./table.js";
import { type Where, type SelectOptions, PartialSome } from "@saltcorn/db-common/internal";
import type Field from "./field.js";
/**
 * TableConstraint class
 * @category saltcorn-data
 */
declare class TableConstraint {
    table_id: number;
    type: TypeOption;
    id?: number | null;
    configuration: any;
    table?: Table;
    /**
     * @param {object} o
     */
    constructor(o: TableConstraintCfg);
    /**
     * @type {object}
     */
    get toJson(): {
        type: TypeOption;
        configuration: any;
    };
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {Promise<TableConstraint[]>}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Array<TableConstraint>>;
    /**
     * @param {*} where
     * @returns {Promise<TableConstraint>}
     */
    static findOne(where: Where): Promise<TableConstraint | null>;
    /**
     * @param {*} f
     * @returns {Promise<TableConstraint>}
     */
    static create(f: TableConstraintCfg): Promise<TableConstraint>;
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} table
     * @param {*} field
     * @returns {Promise<void>}
     */
    static delete_field_constraints(table: Table, field: Field): Promise<void>;
    /**
     * @type {string[]}
     */
    static get type_options(): Array<TypeOption>;
}
declare const type_options: readonly ["Unique", "Index", "Formula"];
type TypeOption = (typeof type_options)[number];
type TableConstraintCfg = PartialSome<TableConstraint, "type">;
export default TableConstraint;
//# sourceMappingURL=table_constraints.d.ts.map