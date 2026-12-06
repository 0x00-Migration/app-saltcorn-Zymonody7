import { instanceOfTable, } from "./model-abstracts/abstract_table.js";
import { instanceOfView, } from "./model-abstracts/abstract_view.js";
import { instanceOfPlugin, } from "./model-abstracts/abstract_plugin.js";
/**
 * Type guard for a layout node using html_file.
 * @param object - the value to test
 * @returns true if object is a layout node with an html_file property
 */
export function instanceOWithHtmlFile(object) {
    return object && typeof object !== "string" && "html_file" in object;
}
/**
 * Type guard for {@link FieldViewEdit}.
 * @param object - the value to test
 * @returns true if object is a {@link FieldViewEdit}
 */
export function instanceOfFieldViewEdit(object) {
    return object && typeof object !== "string" && object.isEdit === true;
}
/**
 * Type guard for {@link FieldViewShow}.
 * @param object - the value to test
 * @returns true if object is a {@link FieldViewShow}
 */
export function instanceOfFieldViewShow(object) {
    return object && typeof object !== "string" && object.isEdit === false;
}
/**
 * Type guard for {@link Pack}.
 * @param object - the value to test
 * @returns true if object is a {@link Pack}
 */
export const instanceOfPack = (object) => {
    return (object &&
        "tables" in object &&
        Array.isArray(object.tables) &&
        object.tables.every((t) => instanceOfTable(t)) &&
        "views" in object &&
        Array.isArray(object.views) &&
        object.views.every((v) => instanceOfView(v)) &&
        "plugins" in object &&
        Array.isArray(object.plugins) &&
        object.plugins.every((p) => instanceOfPlugin(p)));
};
//# sourceMappingURL=base_types.js.map