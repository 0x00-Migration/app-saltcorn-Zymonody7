import type { AbstractPageGroup, PageGroupCfg } from "@saltcorn/types/model-abstracts/abstract_page_group";
import Page from "./page.js";
import { Row, SelectOptions, Where } from "@saltcorn/db-common/internal";
import type { AbstractPageGroupMember, PageGroupMemberCfg } from "@saltcorn/types/model-abstracts/abstract_page_group_member";
import type { ConnectedObjects } from "@saltcorn/types/base_types";
import PageGroupMember from "./page_group_member.js";
/**
 * PageGroup class
 * This is a collection of pages that can be requested like a normal page.
 * Each member of the group has an eligibility formula, and the first page whose eligibility formula matches is shown.
 * This can be used to show different pages on different devices.
 */
declare class PageGroup implements AbstractPageGroup {
    id?: number;
    name: string;
    description?: string;
    members: Array<AbstractPageGroupMember>;
    min_role: number;
    random_allocation: boolean;
    constructor(cfg: PageGroupCfg);
    /**
     * determine the first page in the group that matches the client screen size
     * @param data client screen and window size
     * @param user the user or just { role_id: 100 }
     * @param locale
     * @returns the matching page, or null
     */
    getEligiblePage(data: ScreenInfoParams, user: any, locale?: string): Promise<Page | null>;
    /**
     * manipulate the sequence of a member
     * @param member
     * @param mode
     * @returns
     */
    moveMember(member: AbstractPageGroupMember, mode: "Up" | "Down"): Promise<void>;
    /**
     * @returns the members sorted by sequence
     */
    sortedMembers(): Array<AbstractPageGroupMember>;
    loadPages(): Promise<Array<Page>>;
    /**
     * find groups
     * @param where
     * @param selectopts
     * @returns an array of page groups
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<PageGroup[]>;
    /**
     * find one group
     * @param where
     * @returns one page group or null
     */
    static findOne(where: Where): PageGroup | undefined;
    /**
     * create a new group and add members
     * @param cfg
     * @returns the created group
     */
    static create(cfg: PageGroupCfg): Promise<PageGroup>;
    /**
     * update a group
     * @param id id of the group
     * @param row values to update
     */
    static update(id: number, row: Row): Promise<void>;
    /**
     * delete a group
     * @param where
     */
    static delete(where: Where | number): Promise<void>;
    /**
     * delete this group
     */
    delete(): Promise<void>;
    /**
     * duplicate this group with a new name
     * @returns the created group
     */
    clone(): Promise<PageGroup>;
    /**
     * add a member to this group
     * @param cfg
     */
    addMember(cfg: PageGroupMemberCfg): Promise<PageGroupMember>;
    /**
     * clear all members from this group
     */
    clearMembers(): Promise<void>;
    /**
     * remove a member from this group
     * @param id id of the member
     */
    removeMember(id: number): Promise<void>;
    /**
     * find a member
     * @param where
     */
    findMember(where: any): Array<AbstractPageGroupMember>;
    connected_objects(): ConnectedObjects;
}
declare namespace PageGroup {
    type ScreenInfoParams = {
        width: number;
        height: number;
        innerWidth: number;
        innerHeight: number;
    };
}
export type ScreenInfoParams = PageGroup.ScreenInfoParams;
export default PageGroup;
//# sourceMappingURL=page_group.d.ts.map