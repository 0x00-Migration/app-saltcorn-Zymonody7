import type { Where, AggregationOptions } from "@saltcorn/db-common/internal";
import { Value } from "@saltcorn/db-common/internal";
export declare const getAggAndField: (aggregate: string, field: string | undefined, valueFormula: string | undefined, orderBy?: string) => string;
export declare const coerceAggResultTypes: (rows: any, aggregations: {
    [nm: string]: {
        aggregate?: string;
    };
}) => void;
export declare const process_aggregations: (this_table: any, //Table
aggregations: {
    [nm: string]: AggregationOptions;
}, fldNms: string[], values: any[], schema: string) => void;
export declare const aggregation_query_fields: (table_name: string, aggregations: {
    [nm: string]: {
        field?: string;
        valueFormula?: string;
        aggregate: string;
    };
}, options?: {
    where?: Where;
    groupBy?: string[] | string;
    schema?: string;
}) => {
    fldNms: string[];
    sql: string;
    values: Value[];
    where: string;
    groupBy: string[] | null;
};
export declare const joinfield_renamer: (joinFields: any, aggregations: any) => (x: any) => any;
//# sourceMappingURL=query.d.ts.map