/**
 * This is the saltcorn-types package
 * @module
 */
import * as baseTypesImports from "./base_types.js";
import * as commonTypesImports from "./common_types.js";
export var Types;
(function (Types) {
    Types.base_types = baseTypesImports;
    Types.common_types = commonTypesImports;
})(Types || (Types = {}));
import generatorsImport from "./generators.js";
/**
 * Those are generators
 */
export var generators;
(function (generators) {
    generators.generateBool = generatorsImport.generateBool, generators.num_between = generatorsImport.num_between, generators.oneOf = generatorsImport.oneOf, generators.generateString = generatorsImport.generateString;
})(generators || (generators = {}));
export * from "./model-abstracts/index.js";
//# sourceMappingURL=index.js.map