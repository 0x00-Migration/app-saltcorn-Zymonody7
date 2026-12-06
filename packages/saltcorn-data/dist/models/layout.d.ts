/**
 * @category saltcorn-data
 * @module models/layout
 * @subcategory models
 */
import { Layout } from "@saltcorn/types/base_types";
type Visitors = {
    [key: string]: (segment: any, isLazy?: boolean) => any;
};
/**
 * @param layout
 * @param visitors
 * @returns
 */
declare const traverseSync: (layout: Layout, visitors: Visitors | Function) => void;
/**
 * @param layout
 * @param visitors
 * @returns
 */
declare const traverse: (layout: Layout, visitors: Visitors) => Promise<void>;
/**
 * execute a function on each view in the layout
 * @param layout
 * @param f
 * @returns
 */
declare const eachView: (layout: Layout, f: any, state?: any) => Promise<void>;
/**
 * execute a function on each page in the layout
 * @param layout
 * @param f
 * @returns
 */
declare const eachPage: (layout: Layout, f: any) => Promise<void>;
/**
 * @param layout
 * @returns
 */
declare const getViews: (layout: Layout) => Promise<any[]>;
/**
 * @param layout
 * @returns
 */
declare const getStringsForI18n: (layout: Layout) => string[];
/**
 * @param layout
 * @param locale
 */
declare const translateLayout: (layout: Layout, locale: string) => void;
declare const countFields: (layout: Layout) => number;
declare const splitLayoutContainerFields: (layout: Layout) => {
    outer: (newContents: Layout) => Layout;
    inner: any;
};
declare const findLayoutBranchWith: (layouts: Array<Layout>, pred: (l1: Layout) => boolean) => Layout | undefined;
export { eachView, eachPage, getViews, traverse, traverseSync, getStringsForI18n, translateLayout, countFields, splitLayoutContainerFields, findLayoutBranchWith, };
//# sourceMappingURL=layout.d.ts.map