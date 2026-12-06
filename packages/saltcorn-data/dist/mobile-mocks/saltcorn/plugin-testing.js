"use strict";
// Mobile mock for plugin-testing. These are admin-side view validation/test
// helpers, never invoked while rendering views on mobile. Stub the named exports
// (webpack statically validates ESM named imports) with runtime-safe no-ops.
Object.defineProperty(exports, "__esModule", { value: true });
exports.check_view_columns = exports.generate_attributes = void 0;
const generate_attributes = (_typeattrs, _validate, _table_id) => ({});
exports.generate_attributes = generate_attributes;
const check_view_columns = async (_view, _columns) => ({ errors: [], warnings: [] });
exports.check_view_columns = check_view_columns;
//# sourceMappingURL=plugin-testing.js.map