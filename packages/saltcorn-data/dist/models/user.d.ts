import Table from "./table.js";
import { Row, SelectOptions, Where, PartialSome, UserLike } from "@saltcorn/db-common/internal";
import type { ErrorMessage, GenObj, SuccessMessage } from "@saltcorn/types/common_types";
/**
 * User
 * @category saltcorn-data
 */
declare class User {
    email: string;
    password: string;
    language?: string;
    _attributes: GenObj;
    api_token?: string | null;
    verification_token?: string;
    verified_on?: Date;
    disabled: boolean;
    id?: number;
    reset_password_token?: string | null;
    reset_password_expiry?: Date | null;
    role_id: number;
    [key: string]: any;
    /**
     * User constructor
     * @param {object} o
     */
    constructor(o: UserCfg | User);
    /**
     * Get bcrypt hash for Password
     * @param pw - password string
     * @returns {Promise<string>}
     */
    static hashPassword(pw: string): Promise<string>;
    /**
     * Check password
     * @param pw - password string
     * @returns {boolean}
     */
    checkPassword(pw: string): boolean;
    /**
     * Change password
     * @param newpw - new password string
     * @param expireToken - if true than force reset password token
     * @returns {Promise<void>} no result
     */
    changePasswordTo(newpw: string, expireToken?: boolean): Promise<void>;
    /**
     * Find or Create User
     * @param k
     * @param v
     * @param {object} [uo = {}]
     * @returns {Promise<{session_object: {_attributes: {}}, _attributes: {}}|User|*|boolean|{error: string}|User>}
     */
    static findOrCreateByAttribute(k: string, v: any, uo?: any): Promise<User | false | ErrorMessage>;
    /**
     * Create user
     * @param uo - user object
     * @returns {Promise<{error: string}|User>}
     */
    static create(uo: GenObj): Promise<User | ErrorMessage>;
    static matches_existing_user(uo: Row): Promise<boolean>;
    /**
     * Create session object for user
     * @type {{role_id: number, language, id, email, tenant: *}}
     */
    get session_object(): any;
    static get table(): Table;
    /**
     * Authenticate User
     * @param uo - user object
     * @returns {Promise<boolean|User>}
     */
    static authenticate(uo: Row): Promise<User | false>;
    auth_method_allowed(method_name: string): boolean;
    send_verification_email(req?: any, opts?: {
        new_verification_token?: string;
    }): Promise<boolean | any>;
    /**
     * Find users list
     * @param where - where object
     * @returns {Promise<User[]>}
     */
    static findForSession(where: Where): Promise<User | false>;
    /**
     * Find users list
     * @param where - where object
     * @param selectopts - select options
     * @returns {Promise<User[]>}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Array<User>>;
    /**
     * Find one user
     * @param where - where object
     * @returns {Promise<User|*>}
     */
    static findOne(where: Where): Promise<User | undefined>;
    /**
     * Check that user table is not empty in database
     * @deprecated use method count()
     * @returns {Promise<boolean>} true if there are users in db
     */
    static nonEmpty(): Promise<boolean>;
    /**
     * Delete user based on session object
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * Set language for User in database
     * @param language
     * @returns {Promise<void>}
     */
    set_language(language: string): Promise<void>;
    /**
     * Update User
     * @param row
     * @returns {Promise<void>}
     */
    update(row: Partial<User>, plainPassword?: string): Promise<void>;
    /**
     * Get new reset token
     * @returns {Promise<*|string>}
     */
    getNewResetToken(): Promise<string>;
    /**
     * Add new API token to user
     * @returns {Promise<string>}
     */
    getNewAPIToken(): Promise<string>;
    /**
     * Remove API token for user
     * @returns {Promise<string>}
     */
    removeAPIToken(): Promise<null>;
    /**
     * List API tokens for this user
     */
    listApiTokens(): Promise<Array<{
        id: number;
        token: string;
        created_at: Date | string;
    }>>;
    /**
     * Revoke a single API token by id
     */
    revokeApiToken(tokenId: number): Promise<void>;
    /**
     * Revoke original API token stored on users.api_token
     * Also delete any matching row from _sc_api_tokens for this user
     */
    revokeOriginalApiToken(): Promise<void>;
    /**
     * Find user by API token
     */
    static findByApiToken(token: string): Promise<User | undefined>;
    /**
     * Validate password
     * @param pw
     * @returns {string}
     */
    static unacceptable_password_reason(pw: string): string | undefined;
    /**
     * Validate email
     * @param email
     * @returns {boolean}
     */
    static valid_email(email: string): boolean;
    /**
     * Verification with token
     * @param email - email string
     * @param verification_token - verification token string
     * @returns {Promise<{error: string}|boolean>} true if verification passed, error string if not
     */
    static verifyWithToken({ email, verification_token, }: {
        email: string;
        verification_token: string;
    }): Promise<true | ErrorMessage>;
    /**
     * @returns {Promise<boolean>}
     */
    set_to_verified(): Promise<true>;
    /**
     * Reset password using token
     * @param email - email address string
     * @param reset_password_token - reset password token string
     * @param password
     * @param confirm_password
     * @returns {Promise<{error: string}|{success: boolean}>}
     */
    static resetPasswordWithToken({ email, reset_password_token, password, confirm_password, }: {
        email: string;
        reset_password_token: string;
        password: string;
        confirm_password: string;
    }): Promise<SuccessMessage | ErrorMessage>;
    /**
     * Count users in database
     * @param where
     * @returns {Promise<number>}
     */
    static count(where?: Where): Promise<number>;
    /**
     * Get available roles
     * @returns {Promise<*>}
     */
    static get_roles(): Promise<Row[]>;
    /**
     * Generate password
     * @returns {string}
     */
    static generate_password(): string;
    /**
     * @returns {Promise<void>}
     */
    destroy_sessions(): Promise<void>;
    static destroy_all_tenant_sessions(tenant?: string): Promise<void>;
    /**
     * @param {object} req
     */
    relogin(req: NonNullable<any>): Promise<void>;
    /**
     * Return the light/dark mode (`"light"`, `"dark"` or `"auto"`) of the given user,
     * or public if no user is given.
     * @param user - User object
     *
     * @example
     * ```
     * User.lightDarkMode(user)
     * ```
     */
    static lightDarkMode(user?: UserLike): "dark" | "light" | "auto";
}
type UserCfg = PartialSome<User, "email" | "password">;
export default User;
//# sourceMappingURL=user.d.ts.map