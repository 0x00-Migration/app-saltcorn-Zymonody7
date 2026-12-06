// For the typedoc documentation
/**
 * This is the saltcorn-admin-models package.
 * It contains models only required by the admin interface.
 * @module
 */
import backupImport from "./models/backup.js";
/**
 * This is the backup module
 */
export var backup;
(function (backup) {
    backup.create_backup = backupImport.create_backup, backup.restore = backupImport.restore, backup.create_csv_from_rows = backupImport.create_csv_from_rows;
})(backup || (backup = {}));
import packImport from "./models/pack.js";
/**
 * This is the pack module
 */
export var pack;
(function (pack) {
    pack.table_pack = packImport.table_pack, pack.view_pack = packImport.view_pack, pack.plugin_pack = packImport.plugin_pack, pack.page_pack = packImport.page_pack, pack.page_group_pack = packImport.page_group_pack, pack.role_pack = packImport.role_pack, pack.library_pack = packImport.library_pack, pack.trigger_pack = packImport.trigger_pack, pack.model_pack = packImport.model_pack, pack.model_instance_pack = packImport.model_instance_pack, pack.install_pack = packImport.install_pack, pack.fetch_available_packs = packImport.fetch_available_packs, pack.fetch_pack_by_name = packImport.fetch_pack_by_name, pack.can_install_pack = packImport.can_install_pack, pack.uninstall_pack = packImport.uninstall_pack, pack.add_to_menu = packImport.add_to_menu;
})(pack || (pack = {}));
import tenantImport from "./models/tenant.js";
/**
 * This is the tenant module
 */
export var tenant;
(function (tenant) {
    tenant.create_tenant = tenantImport.create_tenant, tenant.insertTenant = tenantImport.insertTenant, tenant.switchToTenant = tenantImport.switchToTenant, tenant.getAllTenants = tenantImport.getAllTenants, tenant.getAllTenantRows = tenantImport.getAllTenantRows, tenant.domain_sanitize = tenantImport.domain_sanitize, tenant.deleteTenant = tenantImport.deleteTenant, tenant.eachTenant = tenantImport.eachTenant, tenant.copy_tenant_template = tenantImport.copy_tenant_template;
})(tenant || (tenant = {}));
//# sourceMappingURL=index.js.map