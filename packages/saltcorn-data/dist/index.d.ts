/**
 * This is saltcorn data
 * @module
 */
import * as _utils from "./utils.js";
import db from "./db/index.js";
export { db };
import * as state from "./db/state.js";
export { state };
export * as models from "./models/index.js";
export declare namespace plugin_helper {
    const run_action_column: ({ col, req, ...rest }: {
        col: import("@saltcorn/types/common_types").GenObj;
        req: import("@saltcorn/types/common_types").GenObj;
        [key: string]: any;
    }) => Promise<any>;
}
export declare namespace utils {
    const NotAuthorized: typeof _utils.NotAuthorized, sleep: typeof _utils.sleep, isPushEnabled: (user?: import("./models/user.js").default) => user is import("./models/user.js").default;
}
import * as web_mobile_commons from "./web-mobile-commons.js";
export { web_mobile_commons };
export declare let migrations: any;
//# sourceMappingURL=index.d.ts.map