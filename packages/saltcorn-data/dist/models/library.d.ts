import type { Where, SelectOptions, Row } from "@saltcorn/db-common/internal";
import type { LibraryCfg } from "@saltcorn/types/model-abstracts/abstract_library";
/**
 * Library Class
 * @category saltcorn-data
 */
declare class Library {
    id?: number;
    name: string;
    icon: string;
    layout: any;
    /**
     * Library constructor
     * @param {object} o
     */
    constructor(o: LibraryCfg | Library);
    /**
     * @param {object} lib_in
     * @returns {Promise<number>} id of the created library item
     */
    static create(lib_in: LibraryCfg): Promise<number>;
    /**
     * @type {...*}
     */
    get toJson(): any;
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {Library[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Library[]>;
    /**
     * @param {*} where
     * @returns {Library}
     */
    static findOne(where: Where): Promise<Library>;
    /**
     * @param {*} what
     * @returns {object}
     */
    suitableFor(what: string): any;
    /**
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * @param {*} row
     * @returns {Promise<void>}
     */
    update(row: Row): Promise<void>;
    /**
     * Saves edits made inside a shared component back to its library row.
     * Last write wins - no live push or conflict detection.
     * @param libraryUpdates
     * @returns {Promise<void>}
     */
    static saveLibraryUpdates(libraryUpdates: {
        library_id: number;
        layout: any;
    }[]): Promise<void>;
    /**
     * Swaps a {type: "library"} reference for its real content, so it renders
     * as if it had been part of the page all along.
     * @param segment
     * @param req
     * @param visitedIds - library ids seen so far on this branch, so a library
     *   that contains itself renders blank instead of looping forever
     * @returns {Promise<void>}
     */
    static resolveSegment(segment: any, req: any, visitedIds?: Set<number>): Promise<void>;
}
export default Library;
//# sourceMappingURL=library.d.ts.map