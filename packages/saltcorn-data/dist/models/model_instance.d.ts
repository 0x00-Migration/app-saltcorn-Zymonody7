import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import { GenObj } from "@saltcorn/types/common_types";
import type { ModelInstanceCfg } from "@saltcorn/types/model-abstracts/abstract_model_instance";
/**
 * Model Class
 * @category saltcorn-data
 */
declare class ModelInstance {
    id?: number;
    name: string;
    model_id: number;
    state: GenObj;
    hyperparameters: GenObj;
    trained_on: Date;
    report: string;
    metric_values: any;
    parameters: any;
    fit_object: Buffer;
    is_default: boolean;
    /**
     * ModelInstance constructor
     * @param {object} o
     */
    constructor(o: ModelInstanceCfg | ModelInstance);
    /**
     * @param {object} lib_in
     */
    static create(lib_in: ModelInstanceCfg): Promise<ModelInstance>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {ModelInstance[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<ModelInstance[]>;
    /**
     * @param {*} where
     * @returns {ModelInstance}
     */
    static findOne(where: Where, selectopts?: SelectOptions): Promise<ModelInstance>;
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Partial<ModelInstance>): Promise<void>;
    predict(rows: Row[]): Promise<any>;
    make_default(disable?: boolean): Promise<void>;
}
export default ModelInstance;
//# sourceMappingURL=model_instance.d.ts.map