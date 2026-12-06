/**
 * @category saltcorn-markup
 * @module layout
 */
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
declare const LayoutExports: ({ blockDispatch, layout, role, alerts, is_owner, req, hints, }: RenderOpts) => string;
export default LayoutExports;
//# sourceMappingURL=layout.d.ts.map