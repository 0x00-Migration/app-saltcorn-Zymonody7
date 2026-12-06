import { Relation } from "./relation.js";
/**
 * RelationsFinder class
 * this finder searches for relations between a sourceTable (table of the topView)
 * and a subView (here the targetTable is used)
 */
export declare class RelationsFinder {
    private maxDepth;
    private allViews;
    private tableIdCache;
    private tableNameCache;
    private fieldCache;
    constructor(allTables: any, allViews: any, maxDepth: number);
    /**
     * creates an array of Relation objects
     * @param sourceTblName
     * @param subView
     * @param excluded
     * @returns
     */
    findRelations(sourceTblName: string, subView: string, excluded: string[]): Array<Relation>;
    /**
     * This is a helper method for findRelations() it returns raw relation strings
     * @param sourceTblName
     * @param subView
     * @param excluded
     * @returns
     */
    singleRelationPaths(sourceTblName: string, subView: string, excluded: string[]): Array<string>;
    /**
     * This is a helper method for findRelations() it returns raw relation strings
     * @param sourceTblName
     * @param subView
     * @param excluded
     * @returns
     */
    multiRelationPaths(sourceTblName: string, subView: string, excluded: string[]): string[];
}
//# sourceMappingURL=relations_finder.d.ts.map