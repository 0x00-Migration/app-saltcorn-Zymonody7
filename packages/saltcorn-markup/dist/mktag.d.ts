import type { Element, Attributes } from "./types.js";
/**
 * @param {string} tnm
 * @param {boolean} voidTag
 * @returns {function}
 */
declare const mkTag: (tnm: string, voidTag?: boolean) => (attributes_or_first_child?: Attributes | Element, ...children: Element[]) => string;
export default mkTag;
//# sourceMappingURL=mktag.d.ts.map