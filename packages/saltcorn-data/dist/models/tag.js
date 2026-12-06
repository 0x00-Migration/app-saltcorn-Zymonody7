import tableMod from "./table.js";
import viewMod from "./view.js";
import pageMod from "./page.js";
import triggerMod from "./trigger.js";
import db from "../db/index.js";
import TagEntry from "./tag_entry.js";
import { comparing } from "../utils.js";
class Tag {
    constructor(o) {
        this.name = o.name;
        this.id = o.id;
        if (o.entries) {
            this.entries = new Array();
            for (const entry of o.entries) {
                this.entries.push(new TagEntry(entry));
            }
        }
    }
    static async find(where, selectopts = { orderBy: "name", nocase: true }) {
        const dbTags = await db.select("_sc_tags", where, selectopts);
        return dbTags.map((dbt) => new Tag(dbt));
    }
    static async findOne(where) {
        const tag = await db.selectMaybeOne("_sc_tags", where);
        return tag ? new Tag(tag) : tag;
    }
    static async findWithEntries(entriesWhere) {
        // TODO transaction
        const ids = new Set((await TagEntry.find(entriesWhere)).map((entry) => entry.tag_id));
        const tags = await Tag.find();
        return tags.filter((tag) => ids.has(tag.id));
    }
    async getEntries() {
        if (!this.entries) {
            this.entries = await TagEntry.find({ tag_id: this.id });
        }
        return this.entries;
    }
    async getTypedIds(memberId) {
        return (await this.getEntries())
            .filter((entry) => entry[memberId])
            .map((entry) => entry[memberId]);
    }
    async getTableIds() {
        return await this.getTypedIds("table_id");
    }
    async getViewIds() {
        return await this.getTypedIds("view_id");
    }
    async getPageIds() {
        return await this.getTypedIds("page_id");
    }
    async getTriggerIds() {
        return await this.getTypedIds("trigger_id");
    }
    async getTypedEntries(model, memberId) {
        const result = new Array();
        for (const entry of await this.getEntries()) {
            if (entry[memberId]) {
                const modelObj = await model.findOne({ id: entry[memberId] });
                if (modelObj)
                    result.push(modelObj);
            }
        }
        result.sort(comparing((t) => t.name?.toLowerCase?.()));
        return result;
    }
    async getTables() {
        return await this.getTypedEntries(tableMod, "table_id");
    }
    async getViews() {
        return await this.getTypedEntries(viewMod, "view_id");
    }
    async getPages() {
        return await this.getTypedEntries(pageMod, "page_id");
    }
    async getTriggers() {
        return await this.getTypedEntries(triggerMod, "trigger_id");
    }
    static async create(cfg) {
        const tag = new Tag(cfg);
        const tid = await db.insert("_sc_tags", { name: tag.name });
        tag.id = tid;
        if (cfg.entries) {
            tag.entries = [];
            for (const entryCfg of cfg.entries) {
                if (entryCfg.table_id ||
                    entryCfg.view_id ||
                    entryCfg.page_id ||
                    entryCfg.trigger_id) {
                    entryCfg.tag_id = tid;
                    tag.entries.push(await TagEntry.create(entryCfg));
                }
            }
        }
        return tag;
    }
    static async update(id, row) {
        await db.update("_sc_tags", row, id);
    }
    async update(row) {
        if (!this.id)
            throw new Error(`To update the tag '${this.name}' the id must be set`);
        await Tag.update(this.id, row);
    }
    static async delete(id) {
        const schema = db.getTenantSchemaPrefix();
        // delete entries
        await db.query(`delete FROM ${schema}_sc_tag_entries WHERE tag_id = $1`, [
            id,
        ]);
        // delete tag
        await db.query(`delete FROM ${schema}_sc_tags WHERE id = $1`, [id]);
    }
    async delete() {
        if (!this.id)
            throw new Error(`To update the tag '${this.name}' the id must be set`);
        await Tag.delete(this.id);
    }
    async addEntry({ table_id, view_id, page_id, trigger_id, }) {
        if (!this.id)
            throw new Error("To add entries, the id must be set");
        await TagEntry.create({
            tag_id: this.id,
            table_id,
            view_id,
            page_id,
            trigger_id,
        });
    }
}
export default Tag;
//# sourceMappingURL=tag.js.map