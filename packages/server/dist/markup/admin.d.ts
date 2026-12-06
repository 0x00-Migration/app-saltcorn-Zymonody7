/**
 * Admin Menu (Settings...)
 * @category server
 * @module markup/admin
 * @subcategory markup
 */
import Form from "@saltcorn/data/models/form";
import { Header, Layout, Req, Res } from "@saltcorn/types/base_types";
/**
 * Restore Backup
 * @param {*} csrf
 * @param {*} inner
 * @param {string} action
 * @returns {*}
 */
declare const restore_backup: (csrf: string, inner: string | string[], action?: string) => string;
declare const upload_language_pack: (req: Req) => string;
/**
 * Add Edit Bar
 * @param {object} opts
 * @param {*} opts.role
 * @param {*} opts.title
 * @param {*} opts.contents
 * @param {*} opts.what
 * @param {*} opts.url
 * @param {*} opts.req
 * @returns {object}
 */
declare const add_edit_bar: ({ role, title, contents, what, url, req, viewtemplate, table, view, cfgUrl, }: {
    role: number;
    title: string;
    contents: Layout | string;
    what?: string;
    url?: string;
    req?: Req;
    viewtemplate?: string;
    table?: string;
    view?: any;
    cfgUrl?: string;
}) => string | {
    above: any[];
    besides?: never;
} | {
    besides: any[];
    widths?: number[];
    breakpoint?: "md" | "sm" | "lg";
    above?: never;
} | {
    [key: string]: any;
    type: "blank" | "breadcrumbs" | "view" | "page" | "table" | "dropdown_menu" | "tabs" | "line_break" | "search_bar" | "card" | "hero" | "pageHeader" | "footer" | "image" | "link" | "container" | "line_break view";
    besides?: never;
    above?: never;
    contents?: Layout | string | Array<Layout | string>;
} | {
    html_file: string;
    html_string?: never;
    above?: never;
} | {
    html_string: string;
    html_file?: never;
    above?: never;
} | {
    above: (string | Layout)[];
    noWrapTop: boolean;
};
declare const append_to_contents: (contents: Layout | string, toAppend: Layout | string) => {
    above: any[];
    besides?: never;
};
declare const add_results_to_contents: (content: Layout | string, resultCollector: any) => string | Layout;
/**
 * Send Settings Page
 * @param {object} opts
 * @param {*} opts.req,
 * @param {*} opts.res,
 * @param {*} opts.main_section,
 * @param {*} opts.main_section_href,
 * @param {*} opts.sub_sections,
 * @param {*} opts.active_sub,
 * @param {*} opts.contents,
 * @param {*} opts.headers,
 * @param {*} opts.no_nav_pills,
 * @param {*} opts.sub2_page,
 * @param {*} opts.requestFluidLayout,
 */
type SettingsPageOpts = {
    req: Req;
    res: Res;
    main_section: string;
    main_section_href: string;
    sub_sections: Array<{
        text: string;
        href: string;
    }>;
    active_sub: string;
    contents: Layout | string;
    headers?: Array<Header>;
    no_nav_pills?: boolean;
    sub2_page?: string;
    page_title?: string;
    requestFluidLayout?: boolean;
};
declare const send_settings_page: ({ req, res, main_section, main_section_href, sub_sections, active_sub, contents, headers, no_nav_pills, sub2_page, page_title, requestFluidLayout, }: SettingsPageOpts) => void;
/**
 * Send InfoArch Page
 * @param {object} args
 * @returns {void}
 */
declare const send_infoarch_page: (args: Omit<SettingsPageOpts, "main_section" | "main_section_href" | "sub_sections">) => void;
/**
 * Send Users Page
 * @param {object} args
 * @returns {void}
 */
declare const send_users_page: (args: Omit<SettingsPageOpts, "main_section" | "main_section_href" | "sub_sections">) => void;
/**
 * Send Files Page
 * @param {object} args
 * @returns {void}
 */
declare const send_files_page: (args: Omit<SettingsPageOpts, "main_section" | "main_section_href" | "sub_sections" | "no_nav_pills">) => void;
declare const send_tags_page: (args: Omit<SettingsPageOpts, "main_section">) => void;
/**
 * Send Events Page
 * @param {object} args
 * @returns {void}
 */
declare const send_events_page: (args: Omit<SettingsPageOpts, "main_section" | "main_section_href" | "sub_sections">) => void;
/**
 * Send Admin page
 * @param {object} args
 * @returns {void}
 */
declare const send_admin_page: (args: Omit<SettingsPageOpts, "main_section" | "main_section_href" | "sub_sections">) => void;
/**
 * Flash start if required
 * @param {*} cfgForm
 * @param {*} req
 * @returns {void}
 */
declare const check_if_restart_required: (cfgForm: Form) => boolean;
/**
 * Flash restart
 * @param {object} req
 * @returns {void}
 */
declare const flash_restart: (req: Req) => void;
/**
 * Config fields form
 * @param {object} opts
 * @param {string[]} opts.field_names
 * @param {object} opts.req
 * @param {*} opts.formArgs
 * @returns {Promise<Form>}
 */
declare const config_fields_form: ({ field_names, req, action, ...formArgs }: {
    field_names: Array<string | {
        section_header?: string;
        sublabel?: string;
        name?: string;
        showIf?: any;
    }>;
    req: Req;
    action: string;
} & Partial<Form>) => Promise<Form>;
/**
 * Save config fields from page
 * @param {*} form
 * @returns {Promise<void>}
 */
declare const save_config_from_form: (form: Form) => Promise<void>;
/**
 * Get Base Domain
 * @returns {string|null} base domain
 */
declare const getBaseDomain: () => string | null;
/**
 * @param {object} req
 * @param {string} domain
 * @returns {boolean}
 */
declare const hostname_matches_baseurl: (req: Req, domain: string) => boolean;
/**
 * @param {string} domain
 * @returns {string[]|boolean}
 */
declare const is_hsts_tld: (domain: string) => boolean;
export { is_hsts_tld, getBaseDomain, hostname_matches_baseurl, restore_backup, add_edit_bar, send_settings_page, send_infoarch_page, config_fields_form, send_users_page, send_events_page, send_admin_page, send_files_page, save_config_from_form, check_if_restart_required, flash_restart, send_tags_page, upload_language_pack, append_to_contents, add_results_to_contents, };
//# sourceMappingURL=admin.d.ts.map