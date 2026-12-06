import type User from "@saltcorn/data/models/user";
import type { Req } from "@saltcorn/types/base_types";
type ResetEmailOptions = {
    creating?: boolean;
    from_admin?: boolean;
};
/**
 * @param {string} link
 * @param {object} user
 * @param {object} req
 * @returns {void}
 */
declare const generate_email: (link: string, user: User, req: Req, options?: ResetEmailOptions) => {
    from: any;
    to: string;
    subject: string;
    text: string;
    html: string;
};
/**
 * @param {object} user
 * @param {object} req
 * @returns {Promise<void>}
 */
declare const send_reset_email: (user: User, req: Req, options?: ResetEmailOptions) => Promise<void>;
/**
 * @param {object} user
 * @param {object} req
 */
declare const get_reset_link: (user: User, req: Req) => Promise<{
    link: string;
    token: string;
}>;
export { send_reset_email, get_reset_link, generate_email };
//# sourceMappingURL=resetpw.d.ts.map