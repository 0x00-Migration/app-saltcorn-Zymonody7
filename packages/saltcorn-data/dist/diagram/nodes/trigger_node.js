import Node from "./node.js";
export class TriggerNode extends Node {
    constructor(name, label, tags, objectId) {
        super("trigger", name, label, tags, objectId);
    }
    cyDataObject() {
        const result = this.commonCyData();
        result.isVirtual = this.objectId ? false : true;
        return result;
    }
}
//# sourceMappingURL=trigger_node.js.map