import { parse_view_select } from "../viewable_fields.js";
import _View from "../models/view.js";
import _Page from "../models/page.js";
import tableMod from "../models/table.js";
import { instanceOfView, } from "@saltcorn/types/model-abstracts/abstract_view";
import { traverseSync } from "../models/layout.js";
import Trigger from "../models/trigger.js";
import { TableNode } from "./nodes/table_node.js";
import { TriggerNode } from "./nodes/trigger_node.js";
import { ViewNode } from "./nodes/view_node.js";
import { PageNode } from "./nodes/page_node.js";
// TODO this is a copy from 'common_list.js'
const setTableRefs = async (views) => {
    const tables = await tableMod.find();
    const getTable = (tid) => tables.find((t) => t.id === tid).name;
    views.forEach((v) => {
        if (v.table_id)
            v.table = getTable(v.table_id);
        else if (v.exttable_name)
            v.table = v.exttable_name;
        else
            v.table = "";
    });
    return views;
};
const setRefs = async (connected) => {
    if (connected.linkedViews)
        await setTableRefs(connected.linkedViews);
    if (connected.embeddedViews)
        await setTableRefs(connected.embeddedViews);
};
/**
 * builds object trees for 'views/pages' with branches for all possible paths
 * @param opts filter and entry pages options.
 * If 'entryPages' is an array, those will be the start nodes of the first graphs
 * @returns root nodes
 */
export async function buildObjectTrees(opts) {
    const result = new Array();
    const helper = new ExtractHelper(opts);
    if (opts.showPages) {
        const entryPages = opts.entryPages
            ? opts.entryPages.filter((p) => !!p)
            : new Array();
        const entryPageTrees = await buildTree(entryPages, helper);
        const allPages = await _Page.find();
        const pageTrees = await buildTree(allPages, helper);
        result.push(...entryPageTrees, ...pageTrees);
    }
    if (opts.showViews) {
        const allViews = await _View.find();
        await setTableRefs(allViews);
        const viewTrees = await buildTree(allViews, helper);
        result.push(...viewTrees);
    }
    return { nodes: result, viewTblIds: helper.viewTblIds };
}
async function buildTree(objects, helper) {
    const result = new Array();
    for (const object of objects) {
        let node;
        let includeObject;
        if (instanceOfView(object)) {
            node = new ViewNode(object, await object.getTags());
            includeObject = includeView(object, helper.opts);
        }
        else {
            node = new PageNode(object, await object.getTags());
            includeObject = includePage(object, helper.opts);
        }
        if (includeObject && !helper.cyIds.has(node.cyId)) {
            helper.cyIds.add(node.cyId);
            const connected = await object.connected_objects();
            await setRefs(connected);
            await helper.handleNodeConnections(node, connected);
            result.push(node);
        }
    }
    return result;
}
/**
 * extracts all 'views/pages' aligned in the layout
 * @param layout view or page layout
 * @returns all found objects
 */
export function extractFromLayout(layout) {
    const embeddedViews = new Array();
    const linkedPages = new Array();
    const linkedViews = new Array();
    traverseSync(layout, {
        view(segment) {
            const select = parse_view_select(segment.view, segment.relation);
            if (!select?.viewname)
                return;
            const view = _View.findOne({ name: select.viewname });
            if (view)
                embeddedViews.push(view);
        },
        view_link(segment) {
            const select = parse_view_select(segment.view, segment.relation);
            if (!select?.viewname)
                return;
            const view = _View.findOne({ name: select.viewname });
            if (view)
                linkedViews.push(view);
        },
        link(segment) {
            if (segment.link_src === "View") {
                const parts = segment.url.split("/");
                const viewName = parts[parts.length - 1];
                const view = _View.findOne({ name: viewName });
                if (view)
                    linkedViews.push(view);
            }
            else if (segment.link_src === "Page") {
                const parts = segment.url.split("/");
                const pagename = parts[parts.length - 1];
                const page = _Page.findOne({ name: pagename });
                if (page)
                    linkedPages.push(page);
            }
        },
    });
    return {
        embeddedViews,
        linkedViews,
        linkedPages,
    };
}
/**
 * extracts all views from 'columns'
 * @param columns columns from a view configuration
 * @returns all found objects
 */
export function extractFromColumns(columns) {
    const linkedViews = new Array();
    for (const column of columns) {
        if (column.type === "ViewLink") {
            const select = parse_view_select(column.view, column.relation);
            const view = _View.findOne({ name: select.viewname });
            if (view)
                linkedViews.push(view);
        }
    }
    // currently only used for list
    // TODO embedded views and linked pages for other templates
    return { linkedViews };
}
/**
 * extracts one view that is used to create new entries
 * e.g. an embedded edit under the table of a list
 * @param configuration config of the view
 * @returns
 */
export function extractViewToCreate(configuration) {
    const { view_to_create, create_view_display } = configuration;
    if (view_to_create) {
        const View = _View;
        const viewToCreate = View.findOne({ name: view_to_create });
        if (viewToCreate) {
            if (create_view_display === "Link" || create_view_display === "Popup") {
                return {
                    linkedViews: [viewToCreate],
                };
            }
            else {
                return {
                    embeddedViews: [viewToCreate],
                };
            }
        }
    }
    return null;
}
/**
 * helper to keep track of added nodes ('cyIds')
 */
class ExtractHelper {
    constructor(opts) {
        this.cyIds = new Set();
        this.viewTblIds = new Set();
        this.assignedTblIds = null;
        this.opts = opts;
    }
    async handleNodeConnections(oldNode, connected) {
        if (this.opts.showViews && connected.embeddedViews)
            for (const embeddedView of connected.embeddedViews) {
                if (embeddedView && includeView(embeddedView, this.opts))
                    await this.addEmbeddedView(oldNode, embeddedView);
            }
        if (this.opts.showPages && connected.linkedPages)
            for (const linkedPage of connected.linkedPages) {
                if (linkedPage && includePage(linkedPage, this.opts))
                    await this.addLinkedPageNode(oldNode, linkedPage);
            }
        if (this.opts.showViews && connected.linkedViews)
            for (const linkedView of connected.linkedViews) {
                if (linkedView && includeView(linkedView, this.opts))
                    await this.addLinkedViewNode(oldNode, linkedView);
            }
        if (this.opts.showTables && connected.tables)
            for (const table of connected.tables) {
                if (table && includeTable(table, this.opts)) {
                    await this.addTableNode(oldNode, table);
                }
            }
    }
    async addLinkedViewNode(oldNode, newView) {
        await newView.getTags();
        const newNode = new ViewNode(newView, await newView.getTags());
        oldNode.linked.push(newNode);
        if (!this.cyIds.has(newNode.cyId)) {
            this.cyIds.add(newNode.cyId);
            const connections = await newView.connected_objects();
            await setRefs(connections);
            await this.handleNodeConnections(newNode, connections);
        }
    }
    async addEmbeddedView(oldNode, embedded) {
        await embedded.getTags();
        const newNode = new ViewNode(embedded, await embedded.getTags());
        oldNode.embedded.push(newNode);
        if (!this.cyIds.has(newNode.cyId)) {
            this.cyIds.add(newNode.cyId);
            const connections = await embedded.connected_objects();
            await setRefs(connections);
            await this.handleNodeConnections(newNode, connections);
        }
    }
    async addLinkedPageNode(oldNode, newPage) {
        await newPage.getTags();
        const newNode = new PageNode(newPage, await newPage.getTags());
        oldNode.linked.push(newNode);
        if (!this.cyIds.has(newNode.cyId)) {
            this.cyIds.add(newNode.cyId);
            const connections = await newPage.connected_objects();
            await setRefs(connections);
            await this.handleNodeConnections(newNode, connections);
        }
    }
    async addTableNode(oldNode, table) {
        const tableNode = new TableNode(table, await table.getTags());
        this.assignedTblIds = new Set();
        this.assignedTblIds.add(table.id);
        this.cyIds.add(tableNode.cyId);
        this.viewTblIds.add(tableNode.cyId);
        if (this.opts.showTrigger)
            await this.handleTableTrigger(table, tableNode);
        await this.handleTableForeigns(table, tableNode);
        oldNode.tables.push(tableNode);
        this.assignedTblIds = null;
    }
    async handleTableForeigns(table, node) {
        const foreigns = await table.getForeignTables();
        for (const foreign of foreigns) {
            if (includeTable(foreign, this.opts) &&
                !this.assignedTblIds.has(foreign.id)) {
                const newNode = new TableNode(foreign, await foreign.getTags());
                this.assignedTblIds.add(foreign.id);
                if (!this.cyIds.has(newNode.cyId))
                    this.cyIds.add(newNode.cyId);
                if (this.opts.showTrigger)
                    await this.handleTableTrigger(foreign, newNode);
                await this.handleTableForeigns(foreign, newNode);
                node.tables.push(newNode);
            }
        }
    }
    async handleTableTrigger(table, tableNode) {
        const triggerNodes = new Array();
        const triggers = await Trigger.getAllTableTriggers(table);
        let index = 0;
        for (const trigger of triggers) {
            if (trigger) {
                let newNode = null;
                if (trigger.id && trigger.getTags && includeTrigger(trigger, this.opts))
                    // from db
                    newNode = new TriggerNode(trigger.name, trigger.name, await trigger.getTags(), trigger.id);
                // virtual
                else
                    newNode = new TriggerNode(`${table.name}_${trigger.when_trigger}_${index}`, trigger.when_trigger, []);
                if (newNode) {
                    this.cyIds.add(newNode.cyId);
                    triggerNodes.push(newNode);
                }
            }
            index++;
        }
        if (triggerNodes.length > 0)
            tableNode.trigger = triggerNodes;
    }
}
const includePage = (page, opts) => {
    if (opts.showPages)
        return checkFilterIds(page.id, opts.pageFilterIds);
    else
        return false;
};
const includeView = (view, opts) => {
    if (opts.showViews)
        return checkFilterIds(view.id, opts.viewFilterIds);
    else
        return false;
};
const includeTable = (table, opts) => {
    if (opts.showTables)
        return checkFilterIds(table.id, opts.tableFilterIds);
    else
        return false;
};
const includeTrigger = (trigger, opts) => {
    if (opts.showTrigger)
        return checkFilterIds(trigger.id, opts.triggerFilterIds);
    else
        return false;
};
const checkFilterIds = (id, filterIds) => {
    if (!filterIds)
        return true;
    else if (!id)
        return false;
    else
        return filterIds.has(id);
};
//# sourceMappingURL=node_extract_utils.js.map