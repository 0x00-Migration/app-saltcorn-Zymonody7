import View from "./models/view.js";
import { Column } from "@saltcorn/types/base_types";
declare const generate_attributes: (typeattrs: any, validate?: (attrs: Record<string, any>) => boolean, table_id?: number) => Record<string, any>;
declare const check_view_columns: (view: View, columns: Column[]) => Promise<any>;
export { generate_attributes, check_view_columns };
//# sourceMappingURL=plugin-testing.d.ts.map