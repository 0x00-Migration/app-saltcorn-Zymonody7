/**
 * Workflow Trace Database Access Layer
 * @category saltcorn-data
 * @module models/workflow_trace
 * @subcategory models
 */
import { GenObj } from "@saltcorn/types/common_types";
import type { Where, SelectOptions, Row, PartialSome } from "@saltcorn/db-common/internal";
type MetaDataCfg = PartialSome<MetaData, "name" | "type" | "body">;
/**
 * MetaData Class
 * @category saltcorn-data
 */
declare class MetaData {
    id?: number;
    name: string;
    type: string;
    user_id?: number;
    body: GenObj;
    written_at: Date;
    /**
     * MetaData constructor
     * @param {object} o
     */
    constructor(o: MetaDataCfg | MetaData);
    /**
     * @param {object} lib_in
     */
    static create(run_in: MetaDataCfg): Promise<MetaData>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {MetaData[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<MetaData[]>;
    /**
     * @param {*} where
     * @returns {MetaData}
     */
    static findOne(where: Where): Promise<MetaData>;
    /**
     * @param {*} what
     * @returns {object}
     */
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    update(changes?: Row): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    static count(where?: Where): Promise<number>;
}
export default MetaData;
//# sourceMappingURL=metadata.d.ts.map