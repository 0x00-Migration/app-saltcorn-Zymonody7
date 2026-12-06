"use strict";
// Mobile mock for migrate. Schema migrations are server-only and never run in
// the mobile bundle; stub the named exports (webpack statically validates ESM
// named imports) as runtime-safe no-ops.
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMigrationsInDB = exports.create_blank_migration = exports.migrate = void 0;
const migrate = async (_schema0, _verbose) => { };
exports.migrate = migrate;
const create_blank_migration = async () => { };
exports.create_blank_migration = create_blank_migration;
const getMigrationsInDB = async () => [];
exports.getMigrationsInDB = getMigrationsInDB;
//# sourceMappingURL=migrate.js.map