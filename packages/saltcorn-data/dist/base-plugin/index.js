/**
 * @category saltcorn-data
 * @module base-plugin/index
 * @subcategory base-plugin
 */
import listshowlist from "./viewtemplates/listshowlist.js";
import list from "./viewtemplates/list.js";
import show from "./viewtemplates/show.js";
import feed from "./viewtemplates/feed.js";
import room from "./viewtemplates/room.js";
import wfroom from "./viewtemplates/workflow-room.js";
import edit from "./viewtemplates/edit.js";
import filter from "./viewtemplates/filter.js";
import fileviews from "./fileviews.js";
import * as fieldviews from "./fieldviews.js";
import actions from "./actions.js";
import { string, int, bool, date, float, color } from "./types.js";
const viewtemplates = [
    list,
    edit,
    show,
    listshowlist,
    feed,
    filter,
    room,
    wfroom,
];
const basePlugin = {
    /** @type {number} */
    sc_plugin_api_version: 1,
    /** @type {object[]} */
    types: [string, int, bool, date, float, color],
    /** @type {object[]} */
    viewtemplates,
    /** @type {base-plugin/fileviews} */
    fileviews,
    /** @type {base-plugin/actions} */
    actions,
    /** @type {base-plugin/fieldviews} */
    fieldviews,
    /** @type {object} */
};
export default basePlugin;
//# sourceMappingURL=index.js.map