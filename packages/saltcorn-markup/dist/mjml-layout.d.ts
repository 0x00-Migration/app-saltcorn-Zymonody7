declare const isBlock: (segment: any) => any;
declare const transformTextStyle: (textStyle: string) => {
    [key: string]: string | number;
};
declare const transformLinkSize: (linkSize: string) => {
    padding: string;
    "font-size": string;
} | {
    padding?: undefined;
    "font-size"?: undefined;
};
/**
 *
 * @param segment
 * @param inner
 * @returns
 */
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
    };
}
type RenderOpts = LayoutExports.RenderOpts;
/**
 * @param opts
 * @param opts.blockDispatch
 * @param opts.layout
 * @param opts.role
 * @param opts.alerts
 * @param opts.is_owner
 * @prams req
 * @returns
 */
declare const render: ({ blockDispatch, layout, role, alerts, is_owner, req, }: RenderOpts) => any;
declare const LayoutExports: {
    renderMJML: ({ blockDispatch, layout, role, alerts, is_owner, req, }: RenderOpts) => any;
    transformLinkSize: (linkSize: string) => {
        padding: string;
        "font-size": string;
    } | {
        padding?: undefined;
        "font-size"?: undefined;
    };
    transformTextStyle: (textStyle: string) => {
        [key: string]: string | number;
    };
    applyTextStyle: (segment: any, inner: string) => string;
    isBlock: (segment: any) => any;
};
export { render as renderMJML, transformLinkSize, transformTextStyle, applyTextStyle, isBlock, };
export default LayoutExports;
//# sourceMappingURL=mjml-layout.d.ts.map