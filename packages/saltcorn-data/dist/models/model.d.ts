import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { ModelCfg } from "@saltcorn/types/model-abstracts/abstract_model";
import ModelInstance from "./model_instance.js";
/**
 * Model Class
 * @category saltcorn-data
 */
declare class Model {
    id?: number;
    name: string;
    table_id: number;
    modelpattern: string;
    configuration: any;
    /**
     * Model constructor
     * @param {object} o
     */
    constructor(o: ModelCfg | Model);
    /**
     * @param {object} lib_in
     */
    static create(lib_in: ModelCfg): Promise<Model>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {Model[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Model[]>;
    /**
     * @param {*} where
     * @returns {Model}
     */
    static findOne(where: Where): Promise<Model>;
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Row): Promise<void>;
    get_instances(opts?: any): Promise<ModelInstance[]>;
    get templateObj(): import("@saltcorn/types/base_types").ModelPattern | undefined;
    static get has_templates(): boolean;
    train_instance(name: string, hyperparameters: any, state: {}): Promise<ModelInstance | string>;
    get predictor_function(): (arg1?: string | Row, arg2?: Row) => Promise<any>;
}
export default Model;
//# sourceMappingURL=model.d.ts.map