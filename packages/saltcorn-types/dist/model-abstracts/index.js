import * as fieldImport from "./abstract_field.js";
import * as formImport from "./abstract_form.js";
import * as libraryImport from "./abstract_library.js";
import * as pageImport from "./abstract_page.js";
import * as pluginImport from "./abstract_plugin.js";
import * as roleImport from "./abstract_role.js";
import * as tableImport from "./abstract_table.js";
import * as triggerImport from "./abstract_trigger.js";
import * as viewImport from "./abstract_view.js";
import * as workflowImport from "./abstract_workflow.js";
/**
 * Interfaces shared between a Saltcorn model class (e.g. saltcorn-data's Table)
 * and its typed representation here, so packages that don't depend on
 * saltcorn-data can still refer to a model's shape.
 * @category saltcorn-types
 * @module model-abstracts/index
 * @subcategory model-abstracts
 */
export var ModelAbstracts;
(function (ModelAbstracts) {
    ModelAbstracts.abstract_field = fieldImport;
    ModelAbstracts.abstract_form = formImport;
    ModelAbstracts.abstract_library = libraryImport;
    ModelAbstracts.abstract_page = pageImport;
    ModelAbstracts.abstract_plugin = pluginImport;
    ModelAbstracts.abstract_role = roleImport;
    ModelAbstracts.abstract_table = tableImport;
    ModelAbstracts.abstract_trigger = triggerImport;
    ModelAbstracts.abstract_view = viewImport;
    ModelAbstracts.abstract_workflow = workflowImport;
})(ModelAbstracts || (ModelAbstracts = {}));
//# sourceMappingURL=index.js.map