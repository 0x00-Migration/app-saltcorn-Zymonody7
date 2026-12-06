import Node from "./node.js";
export class PageNode extends Node {
    constructor(page, tags) {
        super("page", page.name, page.name, tags, page.id);
        this.page = page;
    }
    cyDataObject() {
        const result = this.commonCyData();
        result.min_role = this.page.min_role;
        return result;
    }
}
//# sourceMappingURL=page_node.js.map