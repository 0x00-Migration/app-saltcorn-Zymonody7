"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.strict = exports.strictEqual = exports.ok = void 0;
// Mobile mock for node's "assert". Stubs satisfy ESM named/default imports in
// the bundled @saltcorn/data; assertions are no-ops in a mobile environment.
const ok = (_value, _message) => { };
exports.ok = ok;
const strictEqual = (_a, _b, _message) => { };
exports.strictEqual = strictEqual;
const strict = (_value, _message) => { };
exports.strict = strict;
exports.strict.ok = exports.ok;
exports.strict.strictEqual = exports.strictEqual;
//# sourceMappingURL=assert.js.map