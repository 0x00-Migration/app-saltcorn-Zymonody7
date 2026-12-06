import { AbstractTable } from "@saltcorn/types/model-abstracts/abstract_table";
import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
import Node from "./node.js";
export declare class TableNode extends Node {
    table: AbstractTable;
    constructor(table: AbstractTable, tags: Array<AbstractTag>);
    cyDataObject(): any;
}
//# sourceMappingURL=table_node.d.ts.map