import type { Layout, RunExtra, ConnectedObjects } from "@saltcorn/types/base_types";
import { Row, SelectOptions, Where } from "@saltcorn/db-common/internal";
import type { AbstractPage, PageCfg, PagePack } from "@saltcorn/types/model-abstracts/abstract_page";
import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
/**
 * Page Class
 * @category saltcorn-data
 */
declare class Page implements AbstractPage {
    name: string;
    title: string;
    description: string;
    id?: number;
    min_role: number;
    layout: Layout;
    fixed_states: any;
    attributes?: any;
    updated_at?: Date;
    /**
     * @param {object} o
     */
    constructor(o: PageCfg | PagePack | Page);
    /**
     * Find pages in DB
     * @param where
     * @param selectopts
     * @returns {Promise<*>}
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<Page>>;
    /**
     * Find one page
     * @param where
     * @returns {Promise<Page|*>}
     */
    static findOne(where: Where): Page | undefined;
    /**
     * Update page
     * @param id
     * @param row
     * @returns {Promise<void>}
     */
    static update(id: number, row: Row): Promise<void>;
    static state_refresh(): Promise<void>;
    getStringsForI18n(): string[];
    /**
     * Create page
     * @param f
     * @returns {Promise<Page>}
     */
    static create(f: PageCfg | PagePack): Promise<Page>;
    /**
     * Delete current page
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * Is root page for role
     * @returns {Promise<*>}
     */
    is_root_page_for_roles(): Promise<Array<string>>;
    /**
     * get menu label for page
     * @type {string|undefined}
     */
    get menu_label(): string | undefined;
    /**
     * Clone page
     * @returns {Promise<Page>}
     */
    clone(): Promise<Page>;
    /**
     * Run (Show) page
     * @param querystate
     * @param extraArgs
     * @returns {Promise<any>}
     */
    run(querystate: any, extraArgs: RunExtra): Promise<Layout | {
        html_file: string;
    } | {
        html_string: string;
    } | null>;
    /**
     * Full access decision: checks plugin `authorize_page` hooks and combines
     * with min_role. A hook's explicit allow/deny always wins; only when
     * every hook abstains does min_role decide.
     * @param user - the acting user (or undefined/public)
     * @param opts.action - "get" or "post"
     * @param opts.req - the request object, forwarded to hooks
     * @param opts.state - query/state, for action "get"
     * @param opts.body - POST body, for action "post"
     * @returns {Promise<boolean>}
     */
    authorize(user: any, opts: {
        action: "get" | "post";
        req: any;
        state?: Row;
        body?: Row;
    }): Promise<boolean>;
    get html_file(): string | undefined;
    connected_objects(): ConnectedObjects;
    getTags(): Promise<Array<AbstractTag>>;
    static renderEachEmbeddedPageInLayout(layout: Layout, querystate: Row, extraArgs: RunExtra): Promise<void>;
}
export default Page;
//# sourceMappingURL=page.d.ts.map