import { RelationType, ViewDisplayType } from "./relation_types.js";
/**
 * Relation class
 * This is a more common interface for the relation string
 */
export declare class Relation {
    relationString: string;
    sourceTblName: string;
    targetTblName: string;
    viewDisplayType: any;
    subView?: any;
    path: any[];
    static fixedUserRelation: string;
    /**
     * @param relationString
     * @param targetTblName
     * @param subView
     */
    constructor(relationString: string, targetTblName: string, viewDisplayType: ViewDisplayType);
    /**
     * get the relation type
     */
    get type(): RelationType | null;
    isFixedRelation(): boolean;
}
//# sourceMappingURL=relation.d.ts.map