import { DummyNode } from "./nodes/dummy_node.js";
/**
 * aligns the nodes from the application object tree on a raster
 */
export default class CytoscapeRaster {
    constructor(extracted) {
        this.raster = new Array();
        this.cyIds = new Set();
        this.links = new Array();
        this.viewTblIds = extracted.viewTblIds;
        this.initRaster();
        this.alignNodes(extracted.nodes);
    }
    initRaster() {
        const initialRows = 2;
        const initialCols = 2;
        for (let row = 0; row < initialRows; row++) {
            const row = new Array();
            for (let col = 0; col < initialCols; col++) {
                row.push(null);
            }
            this.raster.push(row);
        }
    }
    alignNodes(entryNodes) {
        let startRow = 10;
        let startCol = 2;
        const visitor = buildVisitor(this);
        let maxRowInLine = 0;
        for (const node of entryNodes) {
            const dummyRoot = new DummyNode();
            dummyRoot.linked.push(node);
            const usedSpace = traverse(dummyRoot, visitor, startRow, startCol);
            if (usedSpace.maxRow > maxRowInLine)
                maxRowInLine = usedSpace.maxRow;
            if (usedSpace.maxCol < 10) {
                startCol = usedSpace.maxCol;
            }
            else {
                startRow = maxRowInLine;
                startCol = 2;
                maxRowInLine = 0;
            }
        }
    }
    addNode(node, row, col) {
        this.enlargeIfNecessary(row, col);
        this.raster[row][col] = node;
        this.cyIds.add(node.cyId);
    }
    addLink(source, target, type) {
        this.links.push({
            source,
            target,
            type,
        });
    }
    /**
     * builds cytoscape.js nodes with 'data' and 'position'
     * @returns
     */
    buildCyNodes() {
        const hSpacing = 150;
        const vSpacing = 90;
        const cyNodes = new Array();
        const rowsCount = this.rowsCount();
        const colsCount = this.colsCount();
        for (let row = 0; row < rowsCount; row++) {
            for (let col = 0; col < colsCount; col++) {
                const node = this.raster[row][col];
                if (node) {
                    cyNodes.push({
                        data: node.cyDataObject(),
                        position: {
                            x: col * hSpacing,
                            y: row * vSpacing,
                        },
                    });
                }
            }
        }
        return cyNodes;
    }
    /**
     * builds cytoscape.js edges with 'data'
     * @returns
     */
    buildCyEdges() {
        return this.links.map((link) => {
            return {
                data: {
                    id: `${link.source.cyId}-${link.target.cyId}`,
                    source: link.source.cyId,
                    target: link.target.cyId,
                    type: link.type,
                },
            };
        });
    }
    rowsCount() {
        return this.raster.length;
    }
    colsCount() {
        return this.raster[0].length;
    }
    hasId(cyId) {
        return this.cyIds.has(cyId);
    }
    enlargeIfNecessary(row, col) {
        const currentColSize = this.raster[0].length;
        if (row >= this.raster.length) {
            const diff = row - this.raster.length;
            for (let i = 0; i <= diff; i++) {
                const newRow = new Array();
                for (let j = 0; j < currentColSize; j++)
                    newRow.push(null);
                this.raster.push(newRow);
            }
        }
        if (col >= currentColSize) {
            const diff = col - currentColSize;
            for (let i = 0; i < this.raster.length; i++) {
                for (let j = 0; j <= diff; j++)
                    this.raster[i].push(null);
            }
        }
    }
}
const buildVisitor = (raster) => {
    const handleForeignKeys = (table, row, col) => {
        if (!table.tables || table.tables.length === 0)
            return null;
        let currentRow = row;
        let currentCol = col;
        for (const referenced of table.tables) {
            if (!raster.viewTblIds.has(referenced.cyId)) {
                let triggerCol = currentCol;
                if (referenced.trigger?.length > 0) {
                    for (const trigger of referenced.trigger) {
                        raster.addNode(trigger, currentRow, triggerCol--);
                        raster.addLink(referenced, trigger, "new_target");
                    }
                    currentRow++;
                }
                raster.addNode(referenced, currentRow, currentCol);
                raster.addLink(table, referenced, "new_target");
                const res = handleForeignKeys(referenced, currentRow, currentCol - 1);
                if (res && res.row > currentRow) {
                    currentRow = res.row;
                }
                else {
                    currentRow++;
                }
            }
            else {
                raster.addLink(table, referenced, "existing_target");
            }
        }
        return { row: currentRow, col: currentCol };
    };
    const allignTablesAndTrigger = (source, tables, row, col) => {
        const triggerRow = row;
        let tableRow = row;
        let triggerCol = col;
        let tableCol = col;
        let anyNewTables = false;
        for (const table of tables) {
            if (!raster.hasId(table.cyId)) {
                anyNewTables = true;
                const hasTriggers = table.trigger.length > 0;
                for (const trigger of table.trigger) {
                    raster.addNode(trigger, triggerRow, triggerCol--);
                    raster.addLink(table, trigger, "new_target");
                }
                if (hasTriggers)
                    tableRow = row + 1;
                raster.addNode(table, tableRow, tableCol);
                raster.addLink(source, table, "new_target");
                const pos = handleForeignKeys(table, tableRow, hasTriggers ? triggerCol : tableCol - 1);
                if (pos) {
                    tableRow = pos.row;
                    tableCol = pos.col;
                }
            }
            else {
                raster.addLink(source, table, "existing_target");
            }
        }
        return { row: anyNewTables ? ++tableRow : tableRow, col: tableCol };
    };
    return {
        linked(source, target, row, col, noLink) {
            let insertRow = row;
            let insertCol = col;
            if (!raster.hasId(target.cyId)) {
                insertCol += leftDepth(target, raster);
                const newInsertPos = allignTablesAndTrigger(target, target.tables, insertRow, insertCol);
                if (newInsertPos)
                    insertRow = newInsertPos.row;
                raster.addNode(target, insertRow, insertCol);
                if (newInsertPos)
                    insertCol = newInsertPos.col;
                if (!noLink)
                    raster.addLink(source, target, "new_target");
                return { row: insertRow, col: insertCol };
            }
            else {
                raster.addLink(source, target, "existing_target");
                return null;
            }
        },
        embedded(source, target, row, col) {
            let insertRow = row;
            let insertCol = col;
            if (!raster.hasId(target.cyId)) {
                const newInsertPos = allignTablesAndTrigger(target, target.tables, insertRow, insertCol);
                if (newInsertPos)
                    insertRow = newInsertPos.row;
                raster.addNode(target, insertRow, insertCol);
                raster.addLink(source, target, "new_target");
                return { row: insertRow, col: insertCol };
            }
            else {
                raster.addLink(source, target, "existing_target");
                return null;
            }
        },
    };
};
const traverse = (node, visitor, startRow, startCol) => {
    let maxRow = startRow;
    let rootEmbedMax = maxRow;
    let maxCol = startCol;
    const go = (current, row, col, ignoreLinks, parentIsDummy, shiftEmbedsY) => {
        let insertEmbedCol = col - 1;
        let insertLinkedCol = col + 1;
        let insertEmbedRow = row > maxRow ? row : maxRow + 1;
        let insertLinkedRow = insertEmbedRow;
        // put links from embeds to the parent
        const embeddedLinks = new Array();
        collectEmbeddedLinks(current, embeddedLinks);
        if (shiftEmbedsY)
            insertEmbedRow++;
        // align embeds
        for (const embedded of current.embedded) {
            if (maxRow > insertEmbedRow)
                insertEmbedRow = maxRow;
            const rasterPos = visitor.embedded(current, embedded, insertEmbedRow, insertEmbedCol);
            if (rasterPos) {
                insertEmbedRow = rasterPos.row;
                insertEmbedCol = rasterPos.col;
                go(embedded, insertEmbedRow, insertEmbedCol, true);
                if (++insertEmbedRow > maxRow)
                    maxRow = insertEmbedRow;
            }
        }
        if (parentIsDummy) {
            // branches left from the root shouldn't affect right branches
            rootEmbedMax = maxRow;
            maxRow = 0;
            insertEmbedRow = row;
            insertLinkedRow = row;
        }
        if (!ignoreLinks) {
            const currentIsDummy = current.type === "dummy";
            let shiftEmbedsY = !currentIsDummy; // don't shift embeds from the first node
            // align links
            for (const linked of [...current.linked, ...embeddedLinks]) {
                const rasterPos = visitor.linked(current, linked, insertLinkedRow, insertLinkedCol, currentIsDummy);
                if (rasterPos) {
                    insertLinkedCol = rasterPos.col;
                    insertLinkedRow = rasterPos.row;
                    if (insertLinkedRow > maxRow)
                        maxRow = insertLinkedRow;
                    go(linked, insertLinkedRow, insertLinkedCol, false, currentIsDummy, shiftEmbedsY);
                    if (maxRow > insertLinkedRow)
                        insertLinkedRow = maxRow;
                    else if (++insertLinkedRow > maxRow)
                        maxRow = insertLinkedRow;
                }
            }
        }
        if (insertLinkedCol > maxCol)
            maxCol = insertLinkedCol;
        if (insertEmbedCol > maxCol)
            maxCol = insertEmbedCol;
    };
    go(node, startRow, startCol, false);
    return {
        maxRow: (rootEmbedMax > maxRow ? rootEmbedMax : maxRow) + 1,
        maxCol: maxCol + 1,
    };
};
const leftDepth = (node, raster) => {
    const tblDepth = tableDepth(node, raster);
    const embedDepth = maxEmbedDepth(node.embedded, raster);
    return tblDepth > embedDepth ? tblDepth : embedDepth;
};
const foreignKeysDepth = (tableNode) => {
    let maxDepth = 0;
    const iterate = (current, level) => {
        for (const next of current.tables) {
            let depth = level;
            if (next.trigger.length > 1)
                depth += next.trigger.length - 1;
            maxDepth = depth > maxDepth ? depth : maxDepth;
            iterate(next, level + 1);
        }
    };
    iterate(tableNode, 1);
    return maxDepth;
};
const tableDepth = (parent, raster) => {
    const usedIds = new Set();
    let depth = 0;
    for (const tbl of parent.tables || []) {
        const triggerCount = tbl.trigger.length;
        const fKeysDepth = foreignKeysDepth(tbl);
        if (!raster.hasId(tbl.cyId)) {
            usedIds.add(tbl.cyId);
            if (tbl.trigger.length > 1) {
                depth += triggerCount > 1 ? triggerCount : 1;
            }
            depth += fKeysDepth;
        }
    }
    return depth;
};
const maxEmbedDepth = (nodes, raster) => {
    let max = 0;
    for (const node of nodes) {
        const depth = embedDepth(node, raster);
        if (depth > max)
            max = depth;
    }
    return max;
};
const embedDepth = (parent, raster) => {
    if (raster.hasId(parent.cyId))
        return 0;
    let maxDepth = 0;
    for (const node of parent.embedded) {
        const branchDepth = embedDepth(node, raster);
        maxDepth = branchDepth > maxDepth ? branchDepth : maxDepth;
    }
    let tblSpace = tableDepth(parent, raster);
    return maxDepth + (tblSpace > 1 ? tblSpace : 1);
};
const collectEmbeddedLinks = (parent, result) => {
    for (const embedded of parent.embedded) {
        result.push(...embedded.linked);
        collectEmbeddedLinks(embedded, result);
    }
};
//# sourceMappingURL=cy_raster.js.map