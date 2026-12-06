/**
 * Controls Saltcorn configuration
 * @category saltcorn-data
 * @module db/connect
 * @subcategory db
 */
import type { ConnectObjType } from "@saltcorn/types/base_types";
/**
 * Default data path?
 */
declare const defaultDataPath: string;
/**
 * Prepare Saltcorn connection object that controls main Saltcorn instance settings like:
 * - PostgreSQL or SQLite
 * - Connection to DB settings
 * - Multitenant mode
 * - Web Session secret
 * - File store path
 * - Saltcorn confuration inheritance and fixed configuration
 * For all parameters and priority see the code of function.
 * @param [connSpec = {}]
 * @returns
 */
declare const getConnectObject: (connSpec?: any) => any;
/**
 * Path to Config directory
 */
declare const configFileDir: string;
/**
 * Path to config file .saltcorn
 */
declare const configFilePath: string;
/**
 * Reads Saltcorn configuration file
 * @returns - Returns JSON presentation of Saltcorn confuration file. Returns false in case of Exception.
 */
declare const getConfigFile: () => any;
/**
 * Check that Saltcorn configured to use SQLite as database
 * @param connObj - connectin object
 * @returns - Returns true if Saltcorn configured to use SQLite as database
 */
declare const is_sqlite: (connObj: ConnectObjType) => boolean;
export { getConnectObject, getConfigFile, configFileDir, configFilePath, is_sqlite, defaultDataPath, };
//# sourceMappingURL=connect.d.ts.map