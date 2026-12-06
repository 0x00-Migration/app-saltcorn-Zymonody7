/**
 * resembles a node in the application-diagram
 */
export default class Node {
    /**
     * @param type saltcorn-entity type
     * @param label
     */
    constructor(type, name, label, tags, objectId) {
        this.linked = new Array();
        this.embedded = new Array();
        this.tables = new Array();
        this.trigger = new Array();
        this.tags = new Array();
        // 
        this.assignedTblIds = new Set();
        this.type = type;
        this.name = name;
        this.label = label;
        this.tags = tags;
        this.objectId = objectId;
        this.cyId = `${this.type}_${this.name}`;
    }
    /**
     * returns data common for all subclasses
     * @returns cy node data
     */
    commonCyData() {
        return {
            id: this.cyId,
            type: this.type,
            name: this.name,
            label: this.label,
            tags: this.tags,
            objectId: this.objectId,
        };
    }
}
//# sourceMappingURL=node.js.map