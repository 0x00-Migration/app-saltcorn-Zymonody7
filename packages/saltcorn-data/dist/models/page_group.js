import { getState } from "../db/state.js";
import * as nsState from "../db/state.js";
import db from "../db/index.js";
import Page from "./page.js";
import { satisfies } from "../utils.js";
import PageGroupMember from "./page_group_member.js";
import { eval_expression } from "./expression.js";
/**
 * PageGroup class
 * This is a collection of pages that can be requested like a normal page.
 * Each member of the group has an eligibility formula, and the first page whose eligibility formula matches is shown.
 * This can be used to show different pages on different devices.
 */
class PageGroup {
    constructor(cfg) {
        this.id = cfg.id;
        this.name = cfg.name;
        this.description = cfg.description;
        this.members = cfg.members
            ? cfg.members.map((m) => new PageGroupMember(m))
            : [];
        this.min_role = cfg.min_role || 100;
        this.random_allocation = cfg.random_allocation || false;
    }
    /**
     * determine the first page in the group that matches the client screen size
     * @param data client screen and window size
     * @param user the user or just { role_id: 100 }
     * @param locale
     * @returns the matching page, or null
     */
    async getEligiblePage(data, user, locale) {
        const Page = (await import("./page.js")).default;
        const sorted = this.members.sort((a, b) => a.sequence - b.sequence);
        const expressionRow = {
            ...data,
            locale: locale ||
                (await nsState
                    .getState()
                    .getConfig("default_locale", "en")),
        };
        for (const member of sorted) {
            const res = eval_expression(member.eligible_formula, expressionRow, user, "Page group eligible formula");
            if (res === true) {
                const page = Page.findOne({ id: member.page_id });
                if (page) {
                    if (user.role_id <= page.min_role)
                        return page;
                    else
                        await nsState
                            .getState()
                            .log(4, `page ${page.name} is not accessible for role_id ${user.role_id}`);
                }
            }
        }
        return null;
    }
    /**
     * manipulate the sequence of a member
     * @param member
     * @param mode
     * @returns
     */
    async moveMember(member, mode) {
        const sorted = this.members.sort((a, b) => a.sequence - b.sequence);
        const idx = sorted.findIndex((m) => m.id === member.id);
        if (idx === -1)
            return;
        if (mode === "Up" && idx > 0) {
            const prev = sorted[idx - 1];
            const tmp = prev.sequence;
            await PageGroupMember.update(prev.id, { sequence: member.sequence });
            await PageGroupMember.update(member.id, { sequence: tmp });
        }
        if (mode === "Down" && idx < sorted.length - 1) {
            const next = sorted[idx + 1];
            const tmp = next.sequence;
            await PageGroupMember.update(next.id, { sequence: member.sequence });
            await PageGroupMember.update(member.id, { sequence: tmp });
        }
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * @returns the members sorted by sequence
     */
    sortedMembers() {
        return this.members.sort((a, b) => a.sequence - b.sequence);
    }
    async loadPages() {
        const pageIds = this.members.map(({ page_id }) => page_id);
        const idsLookup = new Set(pageIds);
        return db.supports_large_bind_lists
            ? await Page.find({ id: { in: pageIds } })
            : (await Page.find({})).filter(({ id }) => id && idsLookup.has(id));
    }
    /**
     * find groups
     * @param where
     * @param selectopts
     * @returns an array of page groups
     */
    static async find(where, selectopts = { orderBy: "name", nocase: true }) {
        if (selectopts.cached) {
            return getState()
                .page_groups.map((t) => new PageGroup(t))
                .filter(satisfies(where || {}));
        }
        const groupsDb = await db.select("_sc_page_groups", where, selectopts);
        const groupIds = groupsDb.map((g) => g.id);
        const members = db.supports_large_bind_lists
            ? await db.select("_sc_page_group_members", {
                page_group_id: { in: groupIds },
            })
            : (await db.select("_sc_page_group_members")).filter((m) => groupIds.includes(m.page_group_id));
        const memberToGroup = members.reduce((acc, member) => {
            acc[member.page_group_id] = acc[member.page_group_id] || [];
            acc[member.page_group_id].push(member);
            return acc;
        }, {});
        return groupsDb.map((dbGroup) => {
            const members = (memberToGroup[dbGroup.id] || []).map((m) => new PageGroupMember(m));
            dbGroup.members = members;
            return new PageGroup(dbGroup);
        });
    }
    /**
     * find one group
     * @param where
     * @returns one page group or null
     */
    static findOne(where) {
        const p = getState().page_groups.find(where.id
            ? (t) => t.id === +where.id
            : where.name
                ? (t) => t.name === where.name
                : satisfies(where));
        return p ? new PageGroup({ ...p }) : undefined;
    }
    /**
     * create a new group and add members
     * @param cfg
     * @returns the created group
     */
    static async create(cfg) {
        const pageGroup = new PageGroup(cfg);
        const membersToCopy = pageGroup.members;
        pageGroup.members = [];
        const { id, members, ...rest } = pageGroup;
        const fid = await db.insert("_sc_page_groups", rest);
        pageGroup.id = fid;
        for (const member of membersToCopy) {
            await pageGroup.addMember({
                page_id: member.page_id,
                eligible_formula: member.eligible_formula,
                description: member.description,
            });
        }
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
        return pageGroup;
    }
    /**
     * update a group
     * @param id id of the group
     * @param row values to update
     */
    static async update(id, row) {
        await db.update("_sc_page_groups", row, id);
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * delete a group
     * @param where
     */
    static async delete(where) {
        if (typeof where === "number") {
            const id = where;
            await db.deleteWhere("_sc_page_group_members", { page_group_id: id });
            await db.deleteWhere("_sc_page_groups", { id });
        }
        else {
            const pageGroups = await PageGroup.find(where);
            if (pageGroups.length > 0) {
                const pageGroupIds = pageGroups.map((p) => p.id);
                if (db.supports_large_bind_lists)
                    await db.deleteWhere("_sc_page_group_members", {
                        page_group_id: { in: pageGroupIds },
                    });
                else
                    db.query(`DELETE FROM _sc_page_group_members WHERE page_group_id IN (${pageGroupIds.join(",")})`);
                await db.deleteWhere("_sc_page_groups", where);
            }
        }
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * delete this group
     */
    async delete() {
        if (!this.id)
            throw new Error("Page group must be saved before deleting");
        await PageGroup.delete({ id: this.id });
    }
    /**
     * duplicate this group with a new name
     * @returns the created group
     */
    async clone() {
        const basename = this.name + " copy";
        let newname;
        for (let i = 0; i < 100; i++) {
            newname = i ? `${basename} (${i})` : basename;
            const existing = PageGroup.findOne({ name: newname });
            if (!existing)
                break;
        }
        const createObj = {
            ...this,
            name: newname,
        };
        delete createObj.id;
        const newGroup = await PageGroup.create(createObj);
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
        return newGroup;
    }
    /**
     * add a member to this group
     * @param cfg
     */
    async addMember(cfg) {
        const PageGroupMember = (await import("./page_group_member.js")).default;
        if (!this.id)
            throw new Error("Page group must be saved before adding members");
        const maxSeq = this.members?.length > 0
            ? Math.max(...this.members.map((m) => m.sequence))
            : 0;
        const newMember = await PageGroupMember.create({
            page_group_id: this.id,
            page_id: cfg.page_id,
            sequence: maxSeq + 1,
            eligible_formula: cfg.eligible_formula,
            description: cfg.description,
        });
        this.members.push(newMember);
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
        return new PageGroupMember(newMember);
    }
    /**
     * clear all members from this group
     */
    async clearMembers() {
        await db.deleteWhere("_sc_page_group_members", { page_group_id: this.id });
        this.members = [];
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * remove a member from this group
     * @param id id of the member
     */
    async removeMember(id) {
        const PageGroupMember = (await import("./page_group_member.js")).default;
        await PageGroupMember.delete(id);
        if (!db.getRequestContext()?.client)
            await nsState.getState().refresh_page_groups(true);
    }
    /**
     * find a member
     * @param where
     */
    findMember(where) {
        const pred = PageGroupMember.findPred(where) || satisfies(where);
        return this.members.filter(pred);
    }
    connected_objects() {
        const linkedPages = this.members
            .map((m) => Page.findOne({ id: m.page_id }))
            .filter(Boolean);
        return linkedPages.length > 0 ? { linkedPages } : {};
    }
}
export default PageGroup;
//# sourceMappingURL=page_group.js.map