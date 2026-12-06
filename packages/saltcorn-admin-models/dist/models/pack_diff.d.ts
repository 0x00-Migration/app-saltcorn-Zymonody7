import type { Pack } from "@saltcorn/types/base_types";
export type ChangeKind = "added" | "removed" | "changed";
/** One change inside an item. An empty path means the item value itself. */
export type PathChange = {
    path: string;
    kind: ChangeKind;
    /** omitted for secret values */
    old?: any;
    /** omitted for secret values */
    new?: any;
};
export type SectionDiff = {
    added: string[];
    removed: string[];
    changed: {
        name: string;
        changes: PathChange[];
    }[];
};
export type PackDiff = {
    /** only sections with at least one change */
    sections: Record<string, SectionDiff>;
    summary: {
        added: number;
        removed: number;
        changed: number;
    };
};
/**
 * Compute the structural difference between two packs
 * @param oldPack the "before" pack (object or JSON string)
 * @param newPack the "after" pack (object or JSON string)
 */
declare const diff_packs: (oldPack: Pack | string | null | undefined, newPack: Pack | string | null | undefined) => PackDiff;
export { diff_packs };
declare const _default: {
    diff_packs: (oldPack: Pack | string | null | undefined, newPack: Pack | string | null | undefined) => PackDiff;
};
export default _default;
//# sourceMappingURL=pack_diff.d.ts.map