import { AbstractPageGroupMember, PageGroupMemberCfg } from "@saltcorn/types/model-abstracts/abstract_page_group_member";
import { Row, SelectOptions, Where } from "@saltcorn/db-common/internal";
import type { ConnectedObjects } from "@saltcorn/types/base_types";
/**
 * PageGroupMember class
 */
declare class PageGroupMember implements AbstractPageGroupMember {
    id?: number;
    description?: string;
    page_group_id: number;
    page_id: number;
    sequence: number;
    eligible_formula: string;
    constructor(cfg: PageGroupMemberCfg);
    /**
     * find members
     * @param where
     * @param selectopts
     * @returns an array of page group members
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<PageGroupMember[]>;
    static findOne(where: number | FindOneObj): PageGroupMember | null;
    /**
     * for internal use
     */
    static findPred(where: number | FindOneObj): ((m: AbstractPageGroupMember) => boolean) | null;
    /**
     * create a page group member
     * @param f
     * @param noRrefresh
     * @returns the created member
     */
    static create(f: PageGroupMemberCfg): Promise<PageGroupMember>;
    /**
     * update a page group member
     * @param id id of the member
     * @param row values to update
     * @param noRrefresh if true, the state won't reload
     */
    static update(id: number, row: Row): Promise<void>;
    /**
     * delete this page group member
     * @param noRrefresh if true, the state won't reload
     */
    delete(): Promise<void>;
    /**
     * delete one page group member
     * @param id id of the member
     * @param noRrefresh if true, the state won't reload
     */
    static delete(id: number): Promise<void>;
    connected_objects(): ConnectedObjects;
}
type FindOneObj = {
    page_group_id?: number;
    sequence?: number;
    id?: number | string;
    name?: string;
};
export default PageGroupMember;
//# sourceMappingURL=page_group_member.d.ts.map