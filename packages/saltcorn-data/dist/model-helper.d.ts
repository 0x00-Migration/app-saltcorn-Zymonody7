import { Column } from "@saltcorn/types/base_types";
import type { Row } from "@saltcorn/db-common/internal";
import type Field from "./models/field.js";
interface RunJupyterModelParams {
    csvPath: string;
    configuration: any;
    hyperparameters: any;
    ipynbPath: string;
}
interface ModelResult {
    error?: string;
    fit_object?: Buffer;
    report?: Buffer;
    metric_values?: any;
}
declare const get_predictor: (nbfile: string) => string;
declare const write_csv: (rows: Row[], columns: Column[], fields: Field[], filename: string) => Promise<void>;
declare function shorten_trackback(s: string | undefined): string | undefined;
declare const run_jupyter_model: ({ csvPath, configuration, hyperparameters, ipynbPath, }: RunJupyterModelParams) => Promise<ModelResult>;
export { get_predictor, write_csv, shorten_trackback, run_jupyter_model };
//# sourceMappingURL=model-helper.d.ts.map