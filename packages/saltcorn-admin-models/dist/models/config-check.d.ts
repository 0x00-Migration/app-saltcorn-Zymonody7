import { Req } from "@saltcorn/types/base_types";
/**
 * Run Configuration check
 * @param req
 */
export declare const runConfigurationCheck: (req: Req, destructive?: boolean, app?: any) => Promise<{
    errors: string[];
    passes: string[];
    pass: boolean;
    warnings: string[];
}>;
//# sourceMappingURL=config-check.d.ts.map