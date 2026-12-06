import type { ExtractResult } from "./node_extract_utils.js";
/**
 * generates a cfg to re-init cytoscape.js on ajax requests
 * @param entryNodes roots for the graphs,
                     if not set, roots will be used how the db delivers them
 * @returns cytoscape.js cfg object
 */
export declare function genereateCyCfg(extracted: ExtractResult): any;
/**
 * generates code to initalise cytoscape.js when the page loads the first time
 * @param entryNodes roots for the graphs,
                     if not set, roots will be used how the db delivers them
 * @returns cytoscape.js code as string
 */
export declare function generateCyCode(extracted: ExtractResult): string;
//# sourceMappingURL=cy_generate_utils.d.ts.map