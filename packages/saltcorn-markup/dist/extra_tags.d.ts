/**
 * @category saltcorn-markup
 * @module tags
 */
import type { Element, Attributes } from "./types.js";
import type { IWhiteList } from "xss";
/**
 * @param {string} js
 * @returns {string}
 */
export declare const domReady: (js: string) => string;
export declare const with_curScript: (js: string) => string;
/**
 * @param {string|number} t
 * @returns {string}
 */
export declare const text: (t: string | number, customWhiteList?: IWhiteList) => string;
/**
 * @param {string|number} t
 * @returns {string}
 */
export declare const text_attr: (t: string | number) => string;
/**
 * @param {string} tagName
 * @param  {...*} rest
 * @returns {string}
 */
export declare const genericElement: (tagName: string, attributes_or_first_child?: Attributes | Element, ...children: Element[]) => string;
/** @type {string} */
export declare const nbsp = "&nbsp;";
//# sourceMappingURL=extra_tags.d.ts.map