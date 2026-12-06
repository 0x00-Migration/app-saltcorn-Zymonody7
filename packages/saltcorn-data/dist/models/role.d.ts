/**
 * @category saltcorn-data
 * @module models/role
 * @subcategory models
 */
import type { Where, SelectOptions } from "@saltcorn/db-common/internal";
import type { AbstractRole, RoleCfg } from "@saltcorn/types/model-abstracts/abstract_role";
/**
 * Role class
 * @category saltcorn-data
 */
declare class Role implements AbstractRole {
    id: number;
    role: string;
    /**
     * Role constructor
     * @param {object} o
     */
    constructor(o: RoleCfg);
    /**
     * @param {*} uo
     * @returns {Role}
     */
    static create(uo: RoleCfg): Promise<Role | {
        error: string;
    }>;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {Promise<Role[]>}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Role[]>;
    /**
     * @param {*} where
     * @returns {Promise<Role>}
     */
    static findOne(where: Where): Promise<Role>;
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Partial<Role>): Promise<void>;
}
export default Role;
//# sourceMappingURL=role.d.ts.map