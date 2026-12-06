/**
 * Plugin Handler for Admin zone
 * @category server
 * @module routes/plugins
 * @subcategory routes
 */
import { Req } from "@saltcorn/types/base_types";
/**
 * @type {object}
 * @const
 * @namespace pluginsRouter
 * @category server
 * @subcategory routes
 */
declare const router: Router;
export default router;
/**
 * Get Pluging store itmes
 * @returns {Promise<Object[]>}
 */
declare const get_store_items: (req: Req) => Promise<({
    name: any;
    installed: boolean;
    plugin: boolean;
    description: any;
    documentation_link: any;
    contents: any;
    has_theme: any;
    has_auth: any;
    unsafe: any;
    source: any;
    version: any;
    ready_for_mobile: any;
} | {
    name: string;
    installed: boolean;
    plugin: boolean;
    contents: string | undefined;
    description: string | undefined;
    documentation_link: string | undefined;
    has_theme: boolean | import("@saltcorn/types/base_types").PluginLayout | undefined;
    github: boolean;
    git: boolean;
    local: boolean;
    ready_for_mobile: boolean;
} | {
    name: any;
    installed: any;
    documentation_link: undefined;
    contents: undefined;
    pack: boolean;
    description: any;
})[]>;
export { get_store_items };
//# sourceMappingURL=plugins.d.ts.map