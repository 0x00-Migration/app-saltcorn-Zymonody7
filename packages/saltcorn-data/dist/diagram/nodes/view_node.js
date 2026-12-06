import Node from "./node.js";
export class ViewNode extends Node {
    constructor(view, tags) {
        super("view", view.name, view.name, tags, view.id);
        this.view = view;
    }
    cyDataObject() {
        const result = this.commonCyData();
        // @ts-ignore  TODO check table type
        result.table = this.view.table;
        result.viewtemplate = this.view.viewtemplate;
        result.min_role = this.view.min_role;
        return result;
    }
}
//# sourceMappingURL=view_node.js.map