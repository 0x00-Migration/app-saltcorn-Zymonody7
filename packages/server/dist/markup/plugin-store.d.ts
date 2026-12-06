/**
 * @category server
 * @module markup/plugin-store
 * @subcategory markup
 */
import { PluginLoaderResult, Req } from "@saltcorn/types/base_types";
/**
 * @param {object} plugin
 * @param {object} req
 * @returns {*}
 */
declare const plugin_types_info_card: (plugin: PluginLoaderResult, req: Req) => {
    type: string;
    title: string;
    contents: string[];
};
/**
 * @param {object} plugin
 * @param {object} req
 * @returns {*}
 */
declare const plugin_functions_info_card: (plugin: PluginLoaderResult, req: Req) => {
    type: string;
    title: string;
    contents: string;
};
/**
 * @param {object} plugin
 * @param {object} req
 * @returns {*}
 */
declare const plugin_viewtemplates_info_card: (plugin: PluginLoaderResult, req: Req) => {
    type: string;
    title: string;
    contents: any;
};
/**
 * @param {object} repo
 * @returns {*}
 */
declare const showRepository: (repo: string | null | {
    url: string;
}) => string;
export { plugin_types_info_card, plugin_functions_info_card, plugin_viewtemplates_info_card, showRepository, };
//# sourceMappingURL=plugin-store.d.ts.map