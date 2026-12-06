import Page from "./page.js";
import Table from "./table.js";
import Trigger from "./trigger.js";
import View from "./view.js";
import type { Where, SelectOptions, Row, PartialSome } from "@saltcorn/db-common/internal";
import TagEntry from "./tag_entry.js";
import type { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
declare class Tag implements AbstractTag {
    name: string;
    id?: number;
    entries?: Array<TagEntry>;
    constructor(o: TagCfg | Tag);
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<Tag>>;
    static findOne(where: Where): Promise<Tag>;
    static findWithEntries(entriesWhere: any): Promise<Array<Tag>>;
    getEntries(): Promise<TagEntry[]>;
    private getTypedIds;
    getTableIds(): Promise<number[]>;
    getViewIds(): Promise<number[]>;
    getPageIds(): Promise<number[]>;
    getTriggerIds(): Promise<number[]>;
    private getTypedEntries;
    getTables(): Promise<Table[]>;
    getViews(): Promise<View[]>;
    getPages(): Promise<Page[]>;
    getTriggers(): Promise<Trigger[]>;
    static create(cfg: TagCfg): Promise<Tag>;
    static update(id: number, row: Row): Promise<void>;
    update(row: Row): Promise<void>;
    static delete(id: number): Promise<void>;
    delete(): Promise<void>;
    addEntry({ table_id, view_id, page_id, trigger_id, }: {
        table_id?: number;
        view_id?: number;
        page_id?: number;
        trigger_id?: number;
    }): Promise<void>;
}
type TagCfg = PartialSome<Tag, "name">;
export default Tag;
//# sourceMappingURL=tag.d.ts.map