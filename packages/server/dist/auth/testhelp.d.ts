/**
 * Drop-in replacement for `require("supertest")`: returns an object with
 * get/post/put/delete/patch/head methods that each start a chainable request.
 * @param {object} app - an express app (or any http request listener)
 * @returns {object}
 */
export function request(app: object): object;
/**
 *
 * @returns {Promise<void>}
 */
export function getStaffLoginCookie(): Promise<void>;
/**
 *
 * @returns {Promise<void>}
 */
export function getAdminLoginCookie(): Promise<void>;
/**
 *
 * @returns {Promise<void>}
 */
export function getUserLoginCookie(): Promise<void>;
/**
 *
 * @param {*} width
 * @param {*} height
 * @param {*} innerWidth
 * @param {*} innerHeight
 * @returns
 */
export function prepScreenInfoCookie(width: any, height: any, innerWidth: any, innerHeight: any): string;
export function prepUserAgent(): string;
/**
 *
 * @param {string} path
 * @param {string} dest
 * @returns {void}
 */
export function itShouldRedirectUnauthToLogin(path: string, dest: string): void;
/**
 *
 * @param {string} loc
 * @returns {void}
 * @throws {Error}
 */
export function toRedirect(loc: string): void;
/**
 *
 * @param {string|string[]} exp expected string or for arrrays at least one must be present
 * @param {number} expCode
 * @returns {void}
 * @throws {Error}
 */
export function toInclude(exp: string | string[], expCode?: number): void;
/**
 *
 * @param {number} txt
 * @param {number} expCode
 * @returns {void}
 * @throws {Error}
 */
export function toNotInclude(txt: number, expCode?: number): void;
/**
 *
 * @param {number} expCode
 * @returns {void}
 * @throws {Error}
 */
export function toSucceed(expCode?: number): void;
export function toBeTrue(pred: any, expCode?: number): (res: any) => void;
/**
 * @returns {Promise<void>}
 */
export function resetToFixtures(): Promise<void>;
/**
 *
 * @param {*} pred
 * @returns {void}
 * @throws {Error}
 */
export function succeedJsonWith(pred: any): void;
/**
 *
 * @param {object} res
 * @returns {void}
 * @throws {Error}
 */
export function notAuthorized(res: object): void;
export function notFound(res: any): void;
/**
 *
 * @param {number} code
 * @param {number} pred
 * @returns {void}
 * @throws {Error}
 */
export function respondJsonWith(code: number, pred: number): void;
/**
 *
 * @param {number} expCode
 * @returns {void}
 * @throws {Error}
 */
export function toSucceedWithImage({ expCode, lengthIs }: number): void;
export function succeedJsonWithWholeBody(pred: any): (res: any) => void;
export function resToLoginCookie(res: any): any;
export function itShouldIncludeTextForAdmin(path: any, text: any): void;
export function itShouldNotIncludeTextForAdmin(path: any, text: any): void;
export function load_url_dom(url: any): Promise<any>;
//# sourceMappingURL=testhelp.d.ts.map