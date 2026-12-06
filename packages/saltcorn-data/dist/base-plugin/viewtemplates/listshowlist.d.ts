import View from "../../models/view.js";
import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req } from "@saltcorn/types/base_types";
import type { Where, Row } from "@saltcorn/db-common/internal";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number, viewname: string, { list_view, show_view, list_width, subtables }: GenObj, state: GenObj, extraArgs: GenObj, { getRowQuery }: {
        getRowQuery: (where: Where) => Promise<Row | null>;
    }) => Promise<string>;
    get_state_fields: (table_id: number, viewname: string, { list_view, show_view }: GenObj) => Promise<(({
        input_type: import("@saltcorn/types/model-abstracts/abstract_field").InputType;
    } & {
        name: string;
        required?: boolean;
        label?: string;
        fieldview?: string;
        input_type?: import("@saltcorn/types/model-abstracts/abstract_field").InputType;
        type?: string | import("@saltcorn/types/common_types").Type;
        class?: string | string[];
        primary_key?: boolean;
        sublabel?: string;
        validator?: (arg0: any) => boolean | string | undefined;
        attributes?: GenObj;
        showIf?: {
            [field_name: string]: string | boolean | string[];
        };
        isRepeat?: boolean;
        tstype?: string;
    }) | ({
        type: string | import("@saltcorn/types/common_types").Type;
    } & {
        name: string;
        required?: boolean;
        label?: string;
        fieldview?: string;
        input_type?: import("@saltcorn/types/model-abstracts/abstract_field").InputType;
        type?: string | import("@saltcorn/types/common_types").Type;
        class?: string | string[];
        primary_key?: boolean;
        sublabel?: string;
        validator?: (arg0: any) => boolean | string | undefined;
        attributes?: GenObj;
        showIf?: {
            [field_name: string]: string | boolean | string[];
        };
        isRepeat?: boolean;
        tstype?: string;
    }) | {
        name: string;
        type: string;
        required: boolean;
    })[]>;
    queries: ({ table_id, viewname, configuration: { columns, default_state }, req, }: GenObj) => {
        getRowQuery(uniques: Where): Promise<Row | null>;
    };
    connectedObjects: ({ list_view, show_view, subtables }: GenObj) => Promise<{
        embeddedViews: View[];
    }>;
};
export default _default;
//# sourceMappingURL=listshowlist.d.ts.map