import File from "../models/file.js";
import View from "../models/view.js";
import Table from "../models/table.js";
import Workflow from "../models/workflow.js";
import type { Plugin, Req, Res } from "@saltcorn/types/base_types";
import { sleep } from "../utils.js";
declare const rick_file: () => Promise<File>;
declare const configuration_workflow: () => Workflow;
declare const getActionCounter: () => number;
declare const resetActionCounter: () => void;
declare const plugin_with_routes: () => Plugin;
declare const mockReqRes: {
    req: Req;
    res: Res;
    getStored: () => any;
    reset: () => void;
};
declare const createDefaultView: (table: Table, viewtemplate: string, min_role: number) => Promise<View>;
export { rick_file, plugin_with_routes, configuration_workflow, mockReqRes, getActionCounter, resetActionCounter, sleep, createDefaultView, };
//# sourceMappingURL=mocks.d.ts.map