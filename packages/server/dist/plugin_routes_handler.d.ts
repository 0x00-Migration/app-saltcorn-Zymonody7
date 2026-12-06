export default PluginRoutesHandler;
/**
 * Stores express routers for tenants with plugin routes.
 */
declare class PluginRoutesHandler {
    tenantRouters: {};
    noCsrfUrls: Set<any>;
    initTenantRouter(tenant: any, pluginRoutes: any): void;
}
//# sourceMappingURL=plugin_routes_handler.d.ts.map