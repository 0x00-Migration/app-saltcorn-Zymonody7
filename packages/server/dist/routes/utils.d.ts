/**
 * @category server
 * @module routes/utils
 * @subcategory routes
 */
declare const sqlsanitize: (s?: string) => string;
import { get_base_url } from "@saltcorn/data/models/config";
import { is_relative_url, normalize_relative_url } from "@saltcorn/data/utils";
import Page from "@saltcorn/data/models/page";
import { Req, Res } from "@saltcorn/types/base_types";
import PageGroup from "@saltcorn/data/models/page_group";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
declare const get_sys_info: () => Promise<{
    memUsage: number;
    diskUsage: number;
    cpuUsage: number;
}>;
/**
 * Checks that user logged or not.
 * If not shows than shows flash and redirects to login
 * @param {object} req
 * @param {object} res
 * @param {function} next
 * @returns {void}
 */
declare function loggedIn(req: Req, res: Res, next: any): void;
/**
 * Checks that user has admin role or not.
 * If user hasn't admin role shows flash and redirects user to login or totp
 * @param {object} req
 * @param {object} res
 * @param {function} next
 * @returns {void}
 */
declare function isAdmin(req: Req, res: Res, next: any): void;
/**
 * Reject a request whose session identity was authenticated in a different
 * tenant than the one resolved for this request (from the subdomain). The
 * session store and cookie are shared across all tenants, so without this a
 * session minted in tenant A could be replayed against tenant B and have its
 * home-tenant role applied to tenant B's data. This is the API-router
 * equivalent of the drift guard already enforced in `loggedIn`/`isAdmin`.
 * Bearer (api_token) requests are not authenticated at this point (that happens
 * per-route and is already scoped to the request's schema), so `req.user` is
 * unset for them and they pass through untouched.
 * @param {object} req
 * @param {object} res
 * @param {function} next
 * @returns {void}
 */
declare function rejectTenantDrift(req: Req, res: Res, next: any): void;
/**
 * App-wide guard, run right after passport restores the session: a session
 * user minted in a different tenant than the one resolved for this request
 * is treated as unauthenticated, so every route applies its normal public
 * (role 100) checks instead of the home-tenant role. The session itself is
 * left untouched.
 * @param {object} req
 * @param {object} res
 * @param {function} next
 * @returns {void}
 */
declare function dropTenantDriftUser(req: Req, res: Res, next: any): void;
declare const isAdminOrHasConfigMinRole: (cfg: string | string[]) => (req: Req, res: Res, next: any) => void;
declare const applyUserLocale: (req: Req, res: Res, next: any) => void;
/**
 * Validates the raw Host header before any tenant parsing happens.
 * @param {object} req
 * @returns {boolean}
 */
declare const validateHostAuthority: (req: Req) => boolean;
/**
 * Tries to recognize tenant from HTTP Request
 * @param {object} req
 * @param {number|undefined} hostPartsOffset (optional) for socketIO, to get the tenant with localhost
 * @returns {string}
 */
declare const get_tenant_from_req: (req: Req, hostPartsOffset?: number) => any;
/**
 * middleware to extract the tenant domain and call runWithtenant()
 * @param {object} req
 * @param {object} res
 * @param {function} next
 */
declare const setTenant: (req: Req, res: Res, next: any) => void;
/**
 * Injects hidden input "_csrf" for CSRF token
 * @param {object} req
 * @returns {input}
 */
declare const csrfField: (req: Req) => string;
declare const error_catcher: (fn: (req: Req, res: Res, next: any) => any) => (request: Req, response: Res, next: any) => void;
/**
 * Scans for page title from contents
 * @param {string|object} contents
 * @param {string} viewname
 * @returns {string}
 */
declare const scan_for_page_title: (contents: string | object, viewname: string) => string;
/**
 * Layout options from a page's settings. Shared by the page route and by
 * search results from the page's search bar, so both look the same
 * @param {object} page
 * @returns {object}
 */
declare const pageWrapOpts: (page: any) => {
    bodyClass: string;
    no_menu: any;
    requestFluidLayout: any;
};
/**
 * Layout options from a view's settings, see pageWrapOpts
 * @param {object} view
 * @returns {object}
 */
declare const viewWrapOpts: (view: any) => {
    no_menu: any;
};
/**
 * Gets gir revision
 * @returns {string}
 */
declare const getGitRevision: () => any;
/**
 * Gets session store
 * @returns {session|cookieSession}
 */
declare const getSessionStore: (pruneInterval?: number) => any;
/**
 * appends 'req.query.on_done_redirect' to 'oldPath' if it exists
 * @param {string} oldPath path without 'on_done_redirect'
 * @param {any} req express request
 * @returns a new string with or without on_done_redirect=...
 */
declare const addOnDoneRedirect: (oldPath: string, req: Req) => string;
declare const safe_redirect: (res: Res, url: string | undefined, default_url: string) => void;
/**
 * Check that String is IPv4 address
 * @param {string} hostname
 * @returns {boolean|string[]}
 */
declare const is_ip_address: (hostname: string) => boolean;
declare const tenant_letsencrypt_name: (subdomain: string) => Promise<string | undefined>;
/**
 * Optional ACME directory URL, from SALTCORN_ACME_DIRECTORY_URL. Unset means
 * Let's Encrypt production. Must be passed to `greenlock.manager.defaults()`,
 * not `Greenlock.create()` - the create-time option is silently ignored.
 * @returns {string|undefined}
 */
declare const acme_directory_url: () => string | undefined;
/**
 * Sink for greenlock's events, which otherwise go straight to the console.
 * Adding a site triggers a certificate order that cannot succeed until the
 * server is restarted onto port 80, so that failure is expected and belongs
 * in the log rather than on stdout.
 * @param {string} ev
 * @param {object} args
 * @returns {void}
 */
declare const greenlock_notify: (ev: string, args: any) => void;
/**
 * Rejects an unclosed comment/script/style/textarea/title, which would
 * swallow the rest of the page once injected into `<head>`.
 * @param html
 */
declare const isSafeCustomHtml: (html: string) => boolean;
declare const admin_config_route: ({ router, path, super_path, get_form, field_names, response, flash, }: {
    router: any;
    path: string;
    super_path?: string;
    get_form?: any;
    field_names?: any;
    response: (form: any, req: Req, res: Res) => void;
    flash?: string;
}) => void;
/**
 * Send an HTML string response with injected Saltcorn globals (CSRF token,
 * version tag, locale, page-load tag, admin flag) and normalised static-asset paths.
 * @param {any} req
 * @param {any} res
 * @param {string} html_string
 * @returns
 */
declare const sendHtmlStringWithGlobals: (req: Req, res: Res, html_string: string) => void;
/**
 * Send HTML file to client without any menu
 * @param {any} req
 * @param {any} res
 * @param {string} file
 * @returns
 */
declare const sendHtmlFile: (req: Req, res: Res, file: string) => Promise<void>;
/**
 * set the minimum role for a model (Page, View, ...)
 * @param {any} req
 * @param {any} res
 * @param {any} model
 */
declare const setRole: (req: Req, res: Res, model: any) => Promise<void>;
/**
 * get the eligible page for pagegroup with respect to the screen infos
 * @param {PageGroup} pageGroup
 * @param {any} req
 * @param {any} res
 * @returns eligible page an error message or an object with reload flag
 */
declare const getEligiblePage: (pageGroup: PageGroup, req: Req, res: Res) => Promise<string | Page | {
    isReload: boolean;
} | null>;
/**
 * @param {PageGroup} pageGroup
 * @param {any} req
 * @returns the page, null or an error msg
 */
declare const getRandomPage: (pageGroup: PageGroup, req: Req) => string | Page | undefined;
declare const checkEditPermission: (type: string, user: AbstractUser) => boolean;
export { sqlsanitize, csrfField, loggedIn, isAdmin, isAdminOrHasConfigMinRole, rejectTenantDrift, dropTenantDriftUser, get_base_url, error_catcher, scan_for_page_title, pageWrapOpts, viewWrapOpts, getGitRevision, getSessionStore, validateHostAuthority, applyUserLocale, setTenant, get_tenant_from_req, addOnDoneRedirect, is_relative_url, normalize_relative_url, safe_redirect, is_ip_address, get_sys_info, admin_config_route, sendHtmlFile, sendHtmlStringWithGlobals, setRole, getEligiblePage, getRandomPage, tenant_letsencrypt_name, acme_directory_url, greenlock_notify, checkEditPermission, isSafeCustomHtml, };
//# sourceMappingURL=utils.d.ts.map