"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VM = void 0;
// Mobile mock for "vm2". Stub satisfies the ESM named import in the bundled
// @saltcorn/data; sandboxed VM execution is unavailable in a mobile environment.
class VM {
    constructor(_options) { }
    run(_code, _filename) {
        throw new Error("vm2 may not be used in a mobile enviroment");
    }
}
exports.VM = VM;
//# sourceMappingURL=vm2.js.map