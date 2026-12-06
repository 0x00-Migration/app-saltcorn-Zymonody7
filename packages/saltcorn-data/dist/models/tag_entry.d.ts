import { AbstractTagEntry } from "@saltcorn/types/model-abstracts/abstract_tag_entry";
import type { Row, Where, SelectOptions } from "@saltcorn/db-common/internal";
declare class TagEntry implements AbstractTagEntry {
    id?: number;
    tag_id?: number;
    table_id?: number;
    view_id?: number;
    page_id?: number;
    trigger_id?: number;
    constructor(o: TagEntryCfg | TagEntry);
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<TagEntry>>;
    static findOne(where: Where): Promise<TagEntry>;
    static create(cfg: TagEntryCfg): Promise<TagEntry>;
    static update(id: number, row: Row): Promise<void>;
    delete(): Promise<void>;
    isEmpty(): boolean;
}
declare namespace TagEntry {
    type TagEntryCfg = Partial<TagEntry>;
}
export type TagEntryCfg = Partial<TagEntry>;
export default TagEntry;
//# sourceMappingURL=tag_entry.d.ts.map