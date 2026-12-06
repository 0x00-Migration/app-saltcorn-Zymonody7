"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsyncLocalStorage = void 0;
class AsyncLocalStorage {
    constructor() { }
    getStore() {
        return undefined;
    }
    run(store, callback) {
        return callback();
    }
}
exports.AsyncLocalStorage = AsyncLocalStorage;
//# sourceMappingURL=async_hooks.js.map