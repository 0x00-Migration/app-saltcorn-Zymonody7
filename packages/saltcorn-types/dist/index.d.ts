/**
 * This is the saltcorn-types package
 * @module
 */
import * as baseTypesImports from "./base_types.js";
import * as commonTypesImports from "./common_types.js";
export declare namespace Types {
    export import base_types = baseTypesImports;
    export import common_types = commonTypesImports;
}
/**
 * Those are generators
 */
export declare namespace generators {
    const generateBool: () => boolean, num_between: (lo: number, hi: number) => number, oneOf: (vs: NonNullable<any>) => any, generateString: (minLength?: number, excludes?: string[]) => string;
}
export * from "./model-abstracts/index.js";
//# sourceMappingURL=index.d.ts.map