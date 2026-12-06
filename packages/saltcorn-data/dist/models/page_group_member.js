import { getState } from "../db/state.js";
import pageMod from "./page.js";
import * as nsState from "../db/state.js";
import db from "../db/index.js";
import { satisfies } from "../utils.js";
/**
 * PageGroupMember class
 */
class PageGroupMember {
    constructor(cfg) {
        this.id = cfg.id;
        if (!cfg.page_group_id)
            throw new Error("page_group_id is required");
        this.page_group_id = cfg.page_group_id;
        this.page_id = cfg.page_id;
        this.sequence = cfg.sequence || 0;
        this.eligible_formula = cfg.eligible_formula;
        this.description = cfg.description;
    }
    /**
     * find members
     * @param where
     * @param selectopts
     * @returns an array of page group members
     */
    static async find(where, selectopts = {}) {
        if (selectopts.cached) {
            const groups = getState().page_groups;
            const allMembers = [];
            for (const group of groups) {
                allMembers.push(...group.members);
            }
            return allMembers
                .map((m) => new PageGroupMember(m))
                .filter(satisfies(where || {}));
        }
        else {
            const db_flds = await db.select("_sc_page_group_members", where, selectopts);
            return db_flds.map((dbf) => new PageGroupMember(dbf));
        }
    }
    static findOne(where) {
        const groups = getState().page_groups;
        let pred = PageGroupMember.findPred(where);
        if (!pred)
            throw new Error("Invalid where");
        for (const group of groups) {
            const member = group.members.find(pred);
            if (member)
                return member;
        }
        return null;
    }
    /**
     * for internal use
     */
    static findPred(where) {
        let pred = null;
        if (typeof where === "number" || typeof where === "string") {
            const searchId = +where;
            pred = (m) => m.id === searchId;
        }
        else if (instanceOfFindOneObj(where))
            pred = where.id
                ? (m) => m.id === +where.id
                : where.page_group_id && where.sequence
                    ? (m) => m.page_group_id === where.page_group_id &&
                        m.sequence === where.sequence
                    : null;
        return pred;
    }
    /**
     * create a page group member
     * @param f
     * @param noRrefresh
     * @returns the created member
     */
    static async create(f) {
        const pageGroupMember = new PageGroupMember(f);
        const { id, ...rest } = pageGroupMember;
        const fid = await db.insert("_sc_page_group_members", rest);
        pageGroupMember.id = fid;
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
        return pageGroupMember;
    }
    /**
     * update a page group member
     * @param id id of the member
     * @param row values to update
     * @param noRrefresh if true, the state won't reload
     */
    static async update(id, row) {
        await db.update("_sc_page_group_members", row, id);
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * delete this page group member
     * @param noRrefresh if true, the state won't reload
     */
    async delete() {
        if (!this.id)
            throw new Error("Cannot delete page group member without id");
        await PageGroupMember.delete(this.id);
    }
    /**
     * delete one page group member
     * @param id id of the member
     * @param noRrefresh if true, the state won't reload
     */
    static async delete(id) {
        await db.deleteWhere("_sc_page_group_members", { id });
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    connected_objects() {
        const Page = pageMod;
        const page = Page.findOne({ id: this.page_id });
        return page ? { linkedPages: [page] } : {};
    }
}
function instanceOfFindOneObj(object) {
    return (object &&
        typeof object !== "string" &&
        (("page_group_id" in object &&
            ("sequence" in object || "name" in object)) ||
            "id" in object));
}
export default PageGroupMember;
//# sourceMappingURL=page_group_member.js.map