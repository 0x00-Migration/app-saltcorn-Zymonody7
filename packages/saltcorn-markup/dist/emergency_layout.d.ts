/**
 * @category saltcorn-markup
 * @module emergency_layout
 */
import { Req } from "@saltcorn/types/base_types";
/**
 * @param {string} title
 * @param {string|object} body
 * @param {object[]} alerts
 * @returns {string}
 */
declare const renderBody: ({ title, body, alerts, req, }: {
    title: string;
    body: string | any;
    alerts: any[];
    req: Req;
}) => string;
declare namespace EmergencyLayoutExports {
    type WrapParams = {
        title: string;
        menu: any;
        brand: any;
        req: Req;
        alerts: any[];
        currentUrl: string;
        body: string | any;
        headers: any[];
    };
}
type WrapParams = EmergencyLayoutExports.WrapParams;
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
declare const wrap: ({ title, menu, brand, alerts, currentUrl, body, headers, req, }: WrapParams) => string;
declare const EmergencyLayoutExports: {
    wrap: ({ title, menu, brand, alerts, currentUrl, body, headers, req, }: WrapParams) => string;
    renderBody: ({ title, body, alerts, req, }: {
        title: string;
        body: string | any;
        alerts: any[];
        req: Req;
    }) => string;
};
export { wrap, renderBody };
export default EmergencyLayoutExports;
//# sourceMappingURL=emergency_layout.d.ts.map