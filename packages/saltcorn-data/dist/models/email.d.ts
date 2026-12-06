import type { Transporter } from "nodemailer";
import View from "./view.js";
import type Table from "./table.js";
import User from "./user.js";
declare const mjml2html: (mjmlMarkup: string, opts?: any) => any;
import { AuthorizationCode } from "simple-oauth2";
type MailOpts = any;
declare const emailMockReqRes: {
    req: {
        generate_email: boolean;
        get_base_url: () => any;
        query: import("@saltcorn/types/common_types").GenObj;
        flash: {
            (flash_type: "warning" | "success" | "error" | "danger", message: string): void;
            (flash_type: "warning" | "success" | "error" | "danger"): string;
        };
        user?: import("@saltcorn/types/model-abstracts/abstract_user").AbstractUser;
        csrfToken: () => string;
        getLocale: () => string;
        isAuthenticated: () => boolean;
        headers: import("@saltcorn/types/common_types").GenObj;
        xhr: boolean;
        __: (s: string, ...args: any[]) => string;
        get: (s: string) => string;
        body: any;
        sessionID?: string;
        protocol?: string;
        hostname?: string;
    };
    res: import("@saltcorn/types/base_types").Res;
};
type MicosoftGraphTransporter = {
    sendMail: (mail: MailOpts) => Promise<any>;
};
/**
 * @returns
 */
declare const getMailTransport: () => Promise<Transporter | MicosoftGraphTransporter>;
declare const viewToMjml: (view: View, state: any, options?: {
    locale?: string;
}) => Promise<string>;
/**
 * run the view and create email formatted html
 * @param view view to run
 * @param state state params for the view
 * @returns email formatted html
 */
declare const viewToEmailHtml: (view: View, state: any, options?: {
    locale?: string;
}) => Promise<any>;
/**
 * @param user
 * @param req
 * @param opts
 * @returns true, or an object with an error message
 */
declare const send_verification_email: (user: User, req?: any, opts?: {
    new_verification_token?: string;
}) => Promise<boolean | any>;
/**
 * prepare an attachements array that can be used with nodemailer
 * @param path path to a field or an aggregation relation
 * @param row row for which the email should be send
 * @param user user sending it, or { role_id: 100 }
 * @returns
 */
declare const loadAttachments: (path: string, row: any, user: any) => Promise<{
    path: string;
}[]>;
/**
 * look at aggreation relations pointing at 'table' and return File fields
 * @param table
 * @returns
 */
declare const getFileAggregations: (table: Table) => Promise<string[]>;
declare const getOauth2Client: ({ tokenUrl, authorizeUrl, clientId, clientSecret, }?: {
    tokenUrl: string;
    authorizeUrl: string;
    clientId: string;
    clientSecret: string;
}) => AuthorizationCode<"client_id">;
declare const getTokenString: () => Promise<string>;
export { getMailTransport, send_verification_email, emailMockReqRes, viewToEmailHtml, viewToMjml, loadAttachments, getFileAggregations, mjml2html, getOauth2Client, getTokenString, };
//# sourceMappingURL=email.d.ts.map