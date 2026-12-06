/**
 * DB structure migration functionality
 * @category saltcorn-data
 * @module migrate
 */
declare const getMigrationsInDB: () => Promise<string[]>;
/**
 * Migrate
 * @param schema0 - schema name
 * @returns {Promise<void>}
 */
declare const migrate: (schema0?: string, verbose?: boolean) => Promise<void>;
/**
 * Create blank migration
 * @returns {Promise<void>}
 */
declare const create_blank_migration: () => Promise<void>;
export { migrate, create_blank_migration, getMigrationsInDB };
//# sourceMappingURL=migrate.d.ts.map