/**
 * View Data Access Layer
 * @category saltcorn-data
 * @module models/view
 * @subcategory models
 */
import Workflow from "../models/workflow.js";
import type { ViewTemplate, FieldLike, Tablely, RunExtra, ConnectedObjects, Res, Req } from "@saltcorn/types/base_types";
import type { Where, SelectOptions } from "@saltcorn/db-common/internal";
import { GenObj } from "@saltcorn/types/common_types";
import type { ViewCfg, AbstractView } from "@saltcorn/types/model-abstracts/abstract_view";
import type { AbstractTable } from "@saltcorn/types/model-abstracts/abstract_table";
import { AbstractTag } from "@saltcorn/types/model-abstracts/abstract_tag";
/**
 * View Class
 * @category saltcorn-data
 */
declare class View implements AbstractView {
    name: string;
    id?: number;
    table_id?: number;
    viewtemplate: string;
    min_role: number;
    viewtemplateObj?: ViewTemplate;
    default_render_page?: string;
    exttable_name?: string;
    description?: string;
    table_name?: string;
    configuration?: any;
    attributes?: any;
    table?: AbstractTable;
    singleton?: boolean;
    slug?: any;
    updated_at?: Date;
    /**
     * View constructor
     * @param {object} o
     */
    constructor(o: ViewCfg | View);
    /**
     * @param {object} where
     * @returns {View}
     */
    static findOne(where: Where): View | undefined;
    /**
     * @param where
     * @param selectopts
     * @returns {Promise<View[]>}
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<View>>;
    /**
     * @returns {Promise<object[]>}
     */
    get_state_fields(): Promise<Array<FieldLike>>;
    static state_refresh(): Promise<void>;
    /**
     * Get menu label
     * @type {string|undefined}
     */
    get menu_label(): string | undefined;
    /**
     * @param table
     * @param pred
     * @returns {Promise<object[]>}
     */
    static find_table_views_where(table: number | Tablely | string, pred: FindViewsPred): Promise<Array<View>>;
    /**
     * @type {object}
     */
    get select_option(): any;
    /**
     * @param {function} pred
     * @returns {Promise<object>}
     */
    static find_all_views_where(pred: FindViewsPred): Promise<Array<View>>;
    /**
     * @param {Table|object} table
     * @returns {Promise<View[]>}
     */
    static find_possible_links_to_table(table: number | Tablely | string): Promise<Array<View>>;
    /**
     * Create view in database
     * @param v
     * @returns {Promise<View>}
     */
    static create(v: ViewCfg): Promise<View>;
    /**
     * Clone View
     * @returns {Promise<View>}
     */
    clone(): Promise<View>;
    /**
     * Delete current view from db
     * @returns {Promise<void>}
     */
    delete(): Promise<void>;
    /**
     * Delete list of views
     * @param where - condition
     * @returns {Promise<void>}
     */
    static delete(where: Where): Promise<void>;
    /**
     * Update View description
     * @param v - view name
     * @param id - id
     * @returns {Promise<void>}
     */
    static update(v: any, id: number): Promise<void>;
    /**
     * @param {*} arg
     * @param {boolean} remote
     * @returns {Promise<object>}
     */
    interpolate_title_string(title: string, query: any): Promise<string>;
    /**
     * Full access decision: checks plugin `authorize_view` hooks and combines
     * with min_role. A hook's explicit allow/deny always wins; only when
     * every hook abstains does min_role decide. Proxied to the server on
     * mobile for remote tables, so hooks never need to handle remote/local.
     * @param user - the acting user (or undefined/public)
     * @param opts.action - "get" or "post"
     * @param opts.req - the request object, forwarded to hooks
     * @param opts.state - query/state, for action "get"
     * @param opts.body - POST body, for action "post"
     * @param opts.route - name of a specific viewtemplate custom route being
     *   invoked (ViewTemplate.routes key), if any
     * @param opts.remote - defaults to `this.isRemoteTable()`
     * @returns {Promise<boolean>}
     */
    authorize(user: any, opts: {
        action: "get" | "post";
        req: any;
        state?: GenObj;
        body?: GenObj;
        route?: string;
        remote?: boolean;
    }): Promise<boolean>;
    /**
     * @deprecated use `authorize(user, { action: "post", ... })` instead.
     * `remote` defaults to `false` here, not `isRemoteTable()`.
     * @param arg
     * @param remote
     * @returns {Promise<boolean>}
     */
    authorise_post(arg: {
        body: any;
        table_id: number;
        req: NonNullable<any>;
    }, remote?: boolean): Promise<boolean>;
    /**
     * @deprecated use `authorize(user, { action: "get", ... })` instead.
     * `remote` defaults to `false` here, not `isRemoteTable()`.
     * @param arg
     * @param remote
     * @returns {Promise<boolean>}
     */
    authorise_get(arg: {
        query: any;
        table_id: number;
        req: NonNullable<any>;
    }, remote?: boolean): Promise<boolean>;
    /**
     * @returns {string}
     */
    getStringsForI18n(): string[];
    /**
     * @returns {string}
     */
    runServerSide(query: any): Promise<string>;
    /**
     * Run (Execute) View
     * @param {any} query
     * @param  {RunExtra} extraArgs
     * @param {boolean}  remote
     * @returns {Promise<*>}
     */
    run(query: any, extraArgs: RunExtra, remote?: boolean): Promise<any>;
    /**
     * POSTs to this view's remote server.
     * @returns the parsed response body
     */
    private remotePost;
    /**
     * Proxies an authorize_view hook check to this view's remote server.
     * An access decision, not a viewtemplate query - kept out of queries() below.
     * The server decides against its own session user, not a value we'd send here.
     */
    private remoteAuthorize;
    queries(remote?: boolean, req?: Req, res?: any): any;
    /**
     * @throws {InvalidConfiguration}
     */
    check_viewtemplate(): void;
    /**
     * @param {*} query
     * @param {*} req
     * @param {*} res
     * @param {boolean} remote
     * @returns {Promise<object>}
     */
    run_possibly_on_page(query: any, req: Req, res: Res, remote?: boolean, extra?: any): Promise<string | {
        goto?: string;
    }>;
    /**
     * Run many views with content filtered by query.
     * Used in Search for example
     * @param query this is query string
     * @param extraArgs
     * @param remote
     * @throws
     * @returns
     */
    runMany(query: GenObj, extraArgs: RunExtra, remote?: boolean): Promise<string[] | Array<{
        html: string;
        row: any;
    }>>;
    /**
     * @param {*} query
     * @param {*} body
     * @param {*} extraArgs
     * @param {boolean} remote
     * @returns {Promise<object>}
     */
    runPost(query: GenObj, body: GenObj, extraArgs: RunExtra, remote?: boolean): Promise<any>;
    /**
     * @param {*} route
     * @param {*} body
     * @param {*} res
     * @param {*} extraArgs
     * @param {boolean} remote
     * @returns {Promise<void>}
     */
    runRoute(route: string, body: any, res: Res, extraArgs: RunExtra, remote?: boolean): Promise<any>;
    openDataStream(id: number | undefined, fieldName: string, fieldView: string, user: any, targetOpts: any): Promise<any>;
    /**
     * @param {object} req_query
     * @returns {object}
     */
    combine_state_and_default_state(req_query: any): any;
    /**
     * @param {object} req
     * @returns {Promise<object>}
     */
    get_config_flow(req: Req): Promise<Workflow>;
    rewrite_query_from_slug(query: any, params: any): void;
    inbound_connected_objects(): Promise<ConnectedObjects>;
    connected_objects(): Promise<ConnectedObjects>;
    /**
     * saltcorn-mobile-app helper.
     * True when this process has no local data access and must proxy
     * queries to the server (mobile, online). False on the server, and
     * false on mobile when offline. Not a per-table check despite the name.
     * @returns whether this view's queries must go over the network
     */
    isRemoteTable(): boolean;
    /**
     * get all tags associated with this view
     * @returns a promise with the tags
     */
    getTags(): Promise<Array<AbstractTag>>;
    /**
     * emit a Real-time collaboration event for this view.
     * @param eventType event without view name (e.g. "DROP_EVENT")
     * @param data object you want to get in the event handler
     */
    emitRealTimeEvent(eventType: string, data: any): void;
    /**
     * get event name with view name in it (e.g. DROP_EVENT_my_kanban_view).
     * @param eventType event without view name (e.g. "DROP_EVENT")
     * @returns the full event name
     */
    getRealTimeEventName(eventType: string): string;
    /**
     * Should we render on the local machine or get it from a server?
     * In the normal web mode it's always the server but on mobile, we can render on the device as well
     */
    renderLocally(): boolean;
}
declare namespace View {
    type FindViewsPred = (arg0: {
        viewrow: View;
        viewtemplate?: ViewTemplate;
        state_fields: Array<FieldLike>;
    }) => boolean;
}
type FindViewsPred = View.FindViewsPred;
export default View;
//# sourceMappingURL=view.d.ts.map