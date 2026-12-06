/**
 * @category saltcorn-markup
 * @module emergency_layout
 */
import tags from "./tags.js";
const { ul, li, a, span, hr, div, text, i, h6, h1, p, header, img, footer } = tags;
import renderLayout from "./layout.js";
import layoutUtils from "./layout_utils.js";
const { navbar, alert } = layoutUtils;
/**
 * @param {string} title
 * @param {string|object} body
 * @param {object[]} alerts
 * @returns {string}
 */
const renderBody = ({ title, body, alerts, req, }) => renderLayout({
    blockDispatch: {},
    req,
    layout: typeof body === "string" ? { type: "card", title, contents: body } : body,
    alerts,
});
/**
 * @param {object} opts
 * @param {string} opts.title
 * @param {object} opts.menu
 * @param {object} opts.brand
 * @param {object[]} opts.alerts
 * @param {string} opts.currentUrl
 * @param {string|object} opts.body
 * @param {object[]} opts.headers
 * @param {object} opts.req
 * @returns {string}
 */
const wrap = ({ title, menu, brand, alerts, currentUrl, body, headers, req, }) => navbar(brand, menu, currentUrl) + renderBody({ title, body, alerts, req });
const EmergencyLayoutExports = { wrap, renderBody };
export { wrap, renderBody };
export default EmergencyLayoutExports;
//# sourceMappingURL=emergency_layout.js.map