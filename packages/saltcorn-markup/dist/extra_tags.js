/**
 * @category saltcorn-markup
 * @module tags
 */
import mkTag from "./mktag.js";
import xss from "xss";
import escape from "escape-html";
const whiteList = xss.whiteList;
//https://stackoverflow.com/a/59220393
/**
 * @param {string} js
 * @returns {string}
 */
export const domReady = (js) => `(function(f){if (document.readyState === "complete") f(); else document.addEventListener('DOMContentLoaded',()=>setTimeout(f),false)})(function(){${js}});`;
export const with_curScript = (js) => `((curScript)=>{${js}})(document.currentScript)`;
whiteList.kbd = [];
whiteList.span = ["style"];
whiteList.div = ["style"];
whiteList.td = ["style"];
const mergeWhiteList = (customWhiteList) => {
    const res = JSON.parse(JSON.stringify(whiteList));
    for (const [k, v] of Object.entries(customWhiteList)) {
        if (!v)
            continue;
        if (res[k])
            res[k].push(...v);
        else
            res[k] = v;
    }
    return res;
};
/**
 * @param {string|number} t
 * @returns {string}
 */
export const text = (t, customWhiteList) => t === 0
    ? "0"
    : xss(t, customWhiteList
        ? { whiteList: mergeWhiteList(customWhiteList) }
        : undefined);
/**
 * @param {string|number} t
 * @returns {string}
 */
export const text_attr = (t) => t === 0 ? "0" : escape(t);
/**
 * @param {string} tagName
 * @param  {...*} rest
 * @returns {string}
 */
export const genericElement = (tagName, attributes_or_first_child, ...children) => mkTag(tagName, false)(attributes_or_first_child, ...children);
/** @type {string} */
export const nbsp = "&nbsp;";
//# sourceMappingURL=extra_tags.js.map