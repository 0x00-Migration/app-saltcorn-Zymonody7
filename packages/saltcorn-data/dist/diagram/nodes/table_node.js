import Node from "./node.js";
export class TableNode extends Node {
    constructor(table, tags) {
        super("table", table.name, table.name, tags, table.id);
        this.table = table;
    }
    cyDataObject() {
        const result = this.commonCyData();
        if (this.table.fields) {
            result.fields = this.table.fields.map((field) => {
                return { name: field.name, typeName: field.pretty_type };
            });
        }
        return result;
    }
}
//# sourceMappingURL=table_node.js.map