import { AbstractPage } from "@saltcorn/types/model-abstracts/abstract_page";
import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
import Node from "./node.js";
export declare class PageNode extends Node {
    page: AbstractPage;
    constructor(page: AbstractPage, tags: Array<AbstractTag>);
    cyDataObject(): any;
}
//# sourceMappingURL=page_node.d.ts.map