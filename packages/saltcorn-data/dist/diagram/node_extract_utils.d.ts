import Node from "./nodes/node.js";
import { AbstractPage as Page } from "@saltcorn/types/model-abstracts/abstract_page";
import type { ConnectedObjects } from "@saltcorn/types/base_types";
export type ExtractOpts = {
    entryPages?: Array<Page>;
    showViews: boolean;
    viewFilterIds?: Set<number>;
    showPages: boolean;
    pageFilterIds?: Set<number>;
    showTables: boolean;
    tableFilterIds?: Set<number>;
    showTrigger: boolean;
    triggerFilterIds?: Set<number>;
};
export type ExtractResult = {
    nodes: Array<Node>;
    viewTblIds: Set<string>;
};
/**
 * builds object trees for 'views/pages' with branches for all possible paths
 * @param opts filter and entry pages options.
 * If 'entryPages' is an array, those will be the start nodes of the first graphs
 * @returns root nodes
 */
export declare function buildObjectTrees(opts: ExtractOpts): Promise<ExtractResult>;
/**
 * extracts all 'views/pages' aligned in the layout
 * @param layout view or page layout
 * @returns all found objects
 */
export declare function extractFromLayout(layout: any): ConnectedObjects;
/**
 * extracts all views from 'columns'
 * @param columns columns from a view configuration
 * @returns all found objects
 */
export declare function extractFromColumns(columns: any[]): ConnectedObjects;
/**
 * extracts one view that is used to create new entries
 * e.g. an embedded edit under the table of a list
 * @param configuration config of the view
 * @returns
 */
export declare function extractViewToCreate(configuration: any): ConnectedObjects | null;
//# sourceMappingURL=node_extract_utils.d.ts.map