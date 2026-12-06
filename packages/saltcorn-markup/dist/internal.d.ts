/**
 * @category saltcorn-markup
 * @module layout
 * @description Duplicate of layout.ts for testing purposes
 */
import { Element } from "./types.js";
/**
 * @param {string|any} body
 * @param {object[]} [alerts]
 * @returns {object}
 */
declare const makeSegments: (body: string | any, isWeb: boolean, alerts?: Array<{
    type: "error" | "danger" | "success" | "warning";
    msg: string;
}>) => {
    above: Array<{
        type: string;
        contents: Element;
    }>;
};
declare const textStyleToArray: (textStyle: any) => any[];
declare const applyTextStyle: (segment: any, inner: string) => string;
declare namespace LayoutExports {
    type RenderOpts = {
        blockDispatch?: any;
        layout: any;
        role?: any;
        alerts?: Array<{
            type: "error" | "danger" | "success" | "warning";
            msg: string;
        }>;
        is_owner?: boolean;
        req?: any;
        hints?: any;
    };
}
type RenderOpts = LayoutExports.RenderOpts;
/**
 * @param {object} opts
 * @param {object} opts.blockDispatch
 * @param {object|string} opts.layout
 * @param {object} [opts.role]
 * @param {object[]} [opts.alerts]
 * @param {boolean} opts.is_owner
 * @returns {string}
 */
declare const render: ({ blockDispatch, layout, role, alerts, is_owner, req, hints, }: RenderOpts) => string;
declare const LayoutExports: {
    render: ({ blockDispatch, layout, role, alerts, is_owner, req, hints, }: RenderOpts) => string;
    makeSegments: (body: string | any, isWeb: boolean, alerts?: Array<{
        type: "error" | "danger" | "success" | "warning";
        msg: string;
    }>) => {
        above: Array<{
            type: string;
            contents: Element;
        }>;
    };
    textStyleToArray: (textStyle: any) => any[];
    applyTextStyle: (segment: any, inner: string) => string;
};
export { render, makeSegments, textStyleToArray, applyTextStyle };
export default LayoutExports;
//# sourceMappingURL=internal.d.ts.map