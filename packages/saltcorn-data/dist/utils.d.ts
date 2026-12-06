import { GenObj } from "@saltcorn/types/common_types";
import { Row, Where, prefixFieldsInWhere } from "@saltcorn/db-common/internal";
import type { ConnectedObjects, Req, ResultType, StepResType } from "@saltcorn/types/base_types";
import type Field from "./models/field.js";
import type User from "./models/user.js";
import { HttpsProxyAgent } from "https-proxy-agent";
declare const getFetchProxyOptions: () => {
    agent: HttpsProxyAgent<string>;
} | {
    agent?: undefined;
};
declare const validSqlId: (s: string) => string;
declare const removeEmptyStrings: (obj: GenObj) => GenObj;
declare const removeEmptyStringsKeepNull: (obj: GenObj) => GenObj;
declare const removeDefaultColor: (obj: GenObj) => GenObj;
declare const isEmpty: (o: GenObj) => boolean;
declare const asyncMap: (xs: any[], asyncF: Function) => Promise<any[]>;
declare const numberToBool: (b: boolean) => number | boolean;
declare const stringToJSON: (v: string | any) => any;
declare const apply: (f: Function | any, ...x: any[]) => any;
declare const applyAsync: (f: Function | any, ...x: any[]) => Promise<any>;
declare const structuredClone: (obj: any) => any;
declare class InvalidAdminAction extends Error {
    headline: string;
    httpCode: number;
    severity: number;
    constructor(message: string);
}
declare class InvalidConfiguration extends Error {
    headline: string;
    httpCode: number;
    severity: number;
    constructor(message: string);
}
declare class NotAuthorized extends Error {
    headline: string;
    httpCode: number;
    severity: number;
    constructor(message: string);
}
declare const satisfies: (where?: Where) => (obj: any) => boolean;
declare const getLines: (filename: string, lineCount: number) => Promise<string>;
declare const removeAllWhiteSpace: (s: string) => string;
declare function sleep(ms: number): Promise<unknown>;
/**
 * Runs fn() while holding a cross-node exclusive lock named `name`,
 * released as soon as fn() finishes or throws.
 */
declare function withLock<T>(name: string, fn: () => Promise<T>, opts?: {
    timeoutMs?: number;
}): Promise<T>;
declare const mergeIntoWhere: (where: Where, newWhere: GenObj) => Where;
declare const mergeActionResults: (result: ResultType, stepres: StepResType) => void;
/**
 * @function
 * @param {Date} date
 * @param {string} [hours = 24]
 * @returns {boolean}
 */
declare const isStale: (date: Date | string, hours?: number) => boolean;
/**
 * returns true if it's a node enviroment,
 * false if it's webpack bundled code
 */
declare const isNode: () => boolean;
/**
 * returns true if it's node and not a 'saltcorn mobile requeset'
 * a saltcorn mobile request is identified by the smr header
 * @param req express request
 */
declare const isWeb: (req?: Req | GenObj) => boolean;
/**
 * returns the session id
 * @param req express request
 */
declare const getSessionId: (req?: Req | GenObj) => string;
/**
 * @returns true if the mobile offline mode is active
 */
declare const isOfflineMode: () => boolean;
/**
 * merges the arrays from 'lhs' and 'rhs'
 * @param lhs
 * @param rhs
 * @returns instance with merged arrays
 */
declare const mergeConnectedObjects: (lhs: ConnectedObjects, rhs: ConnectedObjects) => ConnectedObjects;
declare const objectToQueryString: (o: Object) => string;
declare const urlStringToObject: (url: string | null) => any;
/**
 * create a hash from a state object so that views with identical type can be uniquely identified
 * "_page", "_pagesize", "_sortby", "_sortdesc" are ecxluded
 * @param state
 * @param viewname
 * @returns
 */
declare const hashState: (state: any, viewname: string) => string;
declare const extractPagings: (state: any) => any;
/**
 * create a sha1 hash from a string
 * @param s string to hash
 * @returns sha1 hash
 */
declare const hashString: (s: string) => string;
/**
 * check if 'saltcorn' is in the PATH env or build a full path
 * @returns string ready to use for spawn
 */
declare const getSafeSaltcornCmd: () => string;
/**
 * get base_url config without ending slash
 * @returns url or empty string
 */
declare const getSafeBaseUrl: () => any;
/**
 * @param str
 * @returns
 */
declare const removeNonWordChars: (str: string) => string;
declare const nubBy: (prop: string, xs: any[]) => any[];
declare const dollarizeObject: (state: object) => {
    [k: string]: any;
};
/**
 * @returns true if the NODE_ENV is 'test'
 */
declare const isTest: () => boolean;
/**
 * Compare objects (for Array.sort) by property name or function
 */
declare const comparing: (f: ((o: any) => any) | string) => (a: any, b: any) => 0 | 1 | -1;
declare const comparingCaseInsensitive: (k: string) => (a: any, b: any) => 0 | 1 | -1;
declare const comparingCaseInsensitiveValue: (a: any, b: any) => 0 | 1 | -1;
declare const ppVal: (x: any) => any;
declare const interpolate: (s: string | undefined, row: any, user?: any, errorLocation?: string) => string;
declare function escapeHtml(str: string): string;
declare const prepMobileRows: (rows: Row[], fields: Field[]) => Row[];
/**
 * find all files with specific ending
 * @param directory directory to search
 * @param ending wantet ending
 */
declare const filesWithEnding: (directory: string, ending: string) => string[];
declare const safeEnding: (file: string, ending: string) => string;
/**
 * Ensure that string is finished with /
 * @param {string} s
 * @returns {string}
 */
declare const ensure_final_slash: (s: string) => string;
declare const cloneName: (name: string, allNames: Array<string>) => string;
/**
 * @returns if the current schema is the default root schema
 */
declare const isRoot: () => boolean;
/**
 * flat comparison of two objects (fast for comparing objects with primitive values, only first level)
 * @param a lhs
 * @param b rhs
 * @returns true or false
 */
declare const flatEqual: (a: any, b: any) => boolean;
declare const jsIdentifierValidator: (s: string, _: any, field?: {
    required: boolean;
}) => string | undefined;
declare function isValidJsIdentifier(str: string): boolean;
declare const isPushEnabled: (user?: User) => user is User;
/**
 * Mobile helper to render views with the 'mobile_render_server_side' flag server-side
 * @param viewname
 * @param state
 * @returns html string
 */
declare const renderServerSide: (viewname: string, state: any) => Promise<any>;
declare const allReturnDirectives: string[];
declare const secondaryReturnDirectives: Record<string, string[]>;
declare const returnDirectivesOnly: (o: GenObj | undefined | null) => GenObj | undefined | null;
declare const dataModulePath: string;
declare const imageAvailable: (_imageName: string, _preferedVersion: string) => Promise<{
    installed: boolean;
    version?: string;
}>;
declare const pluginsFolderRoot: string;
declare const decodeProvisioningProfile: (provisioningProfile: string) => Promise<{
    guuid: any;
    teamId: any;
    specifier: any;
    identifier: any;
    isAdHoc: any;
}>;
declare const is_relative_url: (url: string) => boolean;
declare const normalize_relative_url: (url: string) => string | null;
declare function toSafeRelativeUrl(input: string): string;
/**
 * Prints elapsed time since start of timer. Inspired by matlab's tic and toc
 *
 * Usage:
 * const toc = tic("view config")
 * ...
 * toc("get tables done")
 * ...
 * toc("returning data")
 */
declare const tic: (...s1s: any[]) => (...s2s: []) => void;
/**
 * Sanitizes a relative URL string.
 * - Ensures it starts with /
 * - Resolves away path traversal sequences (../../etc)
 * - Preserves query string and hash
 *
 * @param {string} rel
 * @returns {string}
 */
export { is_relative_url, normalize_relative_url, toSafeRelativeUrl, dataModulePath, allReturnDirectives, secondaryReturnDirectives, returnDirectivesOnly, cloneName, dollarizeObject, objectToQueryString, removeEmptyStrings, removeEmptyStringsKeepNull, removeDefaultColor, prefixFieldsInWhere, isEmpty, asyncMap, numberToBool, stringToJSON, applyAsync, apply, structuredClone, InvalidAdminAction, InvalidConfiguration, NotAuthorized, satisfies, getLines, removeAllWhiteSpace, sleep, withLock, mergeIntoWhere, isStale, isNode, isWeb, isOfflineMode, mergeConnectedObjects, hashState, hashString, extractPagings, getSafeSaltcornCmd, getSafeBaseUrl, removeNonWordChars, nubBy, isTest, getSessionId, mergeActionResults, urlStringToObject, comparing, comparingCaseInsensitive, comparingCaseInsensitiveValue, ppVal, interpolate, prepMobileRows, filesWithEnding, safeEnding, isRoot, flatEqual, validSqlId, ensure_final_slash, getFetchProxyOptions, jsIdentifierValidator, escapeHtml, isPushEnabled, renderServerSide, imageAvailable, pluginsFolderRoot, decodeProvisioningProfile, isValidJsIdentifier, tic, };
//# sourceMappingURL=utils.d.ts.map