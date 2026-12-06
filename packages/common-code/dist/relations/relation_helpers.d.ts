import { RelationType } from "./relation_types.js";
/**
 * when we don't have the saltcorn state those caches can be used
 * @param allTables
 * @returns tableIdCache, tableNameCache, fieldCache
 */
export declare const buildTableCaches: (allTables: any[]) => {
    tableIdCache: any;
    tableNameCache: any;
    fieldCache: any;
};
/**
 * build an array from the relation string
 * @param s relation syntax
 * @returns the first table (source) and the relation as path array
 */
export declare const parseRelationPath: (s: string) => any;
/**
 * convert a relation array back to string
 * @param sourcetable the first table (source)
 * @param path relation as path array
 * @returns relation syntax as string
 */
export declare const buildRelationPath: (sourcetable: string, path: {
    table: string;
    fkey?: string;
    inboundKey?: string;
}[]) => string;
/**
 * @param type
 * @param relation
 * @param parentTbl
 * @returns
 */
export declare const parseLegacyRelation: (type: any, relation: string, parentTbl: string) => never[] | {
    type: RelationType;
    path: {
        table: string;
        inboundKey: string;
    }[];
} | {
    type: RelationType;
    path: {
        table: string;
    }[];
} | {
    type: RelationType;
    path: {
        fkey: string;
    }[];
};
//# sourceMappingURL=relation_helpers.d.ts.map