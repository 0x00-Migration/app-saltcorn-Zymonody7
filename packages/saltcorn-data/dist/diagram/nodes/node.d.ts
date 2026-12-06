import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
export type NodeType = "view" | "page" | "table" | "trigger" | "dummy";
/**
 * resembles a node in the application-diagram
 */
export default abstract class Node {
    type: NodeType;
    name: string;
    label: string;
    cyId: string;
    objectId?: number | null;
    linked: Node[];
    embedded: Node[];
    tables: Node[];
    trigger: Node[];
    tags: AbstractTag[];
    assignedTblIds: Set<number>;
    /**
     * @param type saltcorn-entity type
     * @param label
     */
    constructor(type: NodeType, name: string, label: string, tags: Array<AbstractTag>, objectId?: number | null);
    /**
     * returns data common for all subclasses
     * @returns cy node data
     */
    protected commonCyData(): any;
    /**
     * returns data specific to a subclass
     */
    abstract cyDataObject(): any;
}
//# sourceMappingURL=node.d.ts.map