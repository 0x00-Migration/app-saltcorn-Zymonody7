/**
 * Extract a zip file to a directory.
 *
 * Entry names are confined to that directory: a name climbing out of it
 * (".." or an absolute path) is an attempt at a zip slip and is refused.
 *
 * @param fnm path of the zip file
 * @param dir directory to extract into
 * @param password password for encrypted archives. If the archive is
 *   encrypted and this is missing or wrong, the thrown error carries
 *   `requiresPassword: true`.
 */
export declare const extractZip: (fnm: string, dir: string, password?: string) => Promise<void>;
//# sourceMappingURL=zip-extract.d.ts.map