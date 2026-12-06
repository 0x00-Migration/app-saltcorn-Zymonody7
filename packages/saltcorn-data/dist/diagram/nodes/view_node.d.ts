import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
import { AbstractView } from "@saltcorn/types/model-abstracts/abstract_view";
import Node from "./node.js";
export declare class ViewNode extends Node {
    view: AbstractView;
    constructor(view: AbstractView, tags: Array<AbstractTag>);
    cyDataObject(): any;
}
//# sourceMappingURL=view_node.d.ts.map