import Node from "./nodes/node.js";
import type { ExtractResult } from "./node_extract_utils.js";
/**
 * aligns the nodes from the application object tree on a raster
 */
export default class CytoscapeRaster {
    private raster;
    private cyIds;
    private links;
    viewTblIds: Set<string>;
    constructor(extracted: ExtractResult);
    private initRaster;
    private alignNodes;
    addNode(node: Node, row: number, col: number): void;
    addLink(source: Node, target: Node, type: LinkType): void;
    /**
     * builds cytoscape.js nodes with 'data' and 'position'
     * @returns
     */
    buildCyNodes(): any[];
    /**
     * builds cytoscape.js edges with 'data'
     * @returns
     */
    buildCyEdges(): any[];
    rowsCount(): number;
    colsCount(): number;
    hasId(cyId: string): boolean;
    private enlargeIfNecessary;
}
type LinkType = "new_target" | "existing_target";
export {};
//# sourceMappingURL=cy_raster.d.ts.map