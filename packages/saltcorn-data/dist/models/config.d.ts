import { Req } from "@saltcorn/types/base_types";
/**
 * Config variables types
 * @namespace
 * @category saltcorn-data
 */
declare const configTypes: ConfigTypes;
declare const available_languages: {
    en: string;
    fr: string;
    de: string;
    da: string;
    es: string;
    no: string;
    sv: string;
    hi: string;
    ru: string;
    nl: string;
    pt: string;
    ar: string;
    it: string;
    zh: string;
    pl: string;
    uk: string;
    si: string;
    el: string;
    th: string;
    bn: string;
    cs: string;
    et: string;
    fil: string;
    id: string;
    ja: string;
    ko: string;
    lv: string;
    lt: string;
    ne: string;
    ro: string;
    sr: string;
    sk: string;
    sl: string;
    tr: string;
    ur: string;
    vt: string;
};
/**
 * Get Config variable value by key (contract)
 * @function
 * @param {string} key
 * @param {object|undefined} def
 * @returns {Promise<object>}
 */
declare const getConfig: (key: string, def?: any) => Promise<any>;
/**
 * Get all config variables list
 * @function
 * @returns {Promise<object>}
 */
declare const getAllConfig: () => Promise<ConfigTypes>;
/**
 * Set config variable value by key
 * @function
 * @param {string} key
 * @param {object} value
 * @returns {Promise<void>}
 */
declare const setConfig: (key: string, value: any) => Promise<void>;
/**
 * Delete config variable
 * @function
 * @param {string} key
 * @returns {Promise<void>}
 */
declare const deleteConfig: (key: string) => Promise<void>;
type RemoveFromMenuOpts = {
    name: string;
    type: "View" | "Page";
};
/**
 * Remove from menu
 * @function
 * @param {object} item
 * @returns {Promise<void>}
 */
declare const remove_from_menu: (item: RemoveFromMenuOpts) => Promise<void>;
/**
 * Check the menu without saving it.
 * @param menu_items
 * @returns error messages, one per broken Dynamic item; empty if all valid
 */
declare const menu_items_errors: (menu_items: any[]) => Promise<string[]>;
/**
 * Save the menu and its unrolled form (Dynamic items expanded).
 * A broken Dynamic item is logged and left out of the unrolled menu, so that
 * unrelated menu changes (e.g. deleting a view) are not blocked by it.
 * Use menu_items_errors to reject invalid menus before saving.
 * @param menu_items
 */
declare const save_menu_items: (menu_items: any[]) => Promise<void>;
declare const get_latest_npm_version: (pkg: string, timeout_ms?: number) => Promise<string>;
declare const get_saltcorn_npm_versions: (timeout_ms?: number) => Promise<string[]>;
/**
 * Get base url
 * @param {object} req
 * @returns {string}
 */
declare const get_base_url: (req?: Req) => string;
/**
 * Check email mask
 * @function
 * @param {string} email
 * @returns {boolean}
 */
declare const check_email_mask: (email: string) => boolean;
export { getConfig, getAllConfig, setConfig, deleteConfig, configTypes, remove_from_menu, available_languages, get_latest_npm_version, get_saltcorn_npm_versions, get_base_url, save_menu_items, menu_items_errors, check_email_mask, };
declare namespace configExports {
    type SingleConfig = Record<string, any>;
    type ConfigTypes = Record<string, SingleConfig>;
}
export type SingleConfig = configExports.SingleConfig;
export type ConfigTypes = configExports.ConfigTypes;
//# sourceMappingURL=config.d.ts.map