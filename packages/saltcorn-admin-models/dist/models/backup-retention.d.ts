/**
 * Tiered (GFS) backup retention classifier.
 *
 * Given a list of backup entries and a keep-policy, returns the entries
 * that should be DELETED. Mirrors the semantics of `restic forget`:
 * for each tier (daily / weekly / monthly / yearly), the newest backup
 * in each of the most recent N buckets is kept. An entry survives if any
 * tier keeps it. `keep_min` is a safety net that guarantees a minimum
 * number of retained backups regardless of age.
 *
 * Pure and I/O-free: no Saltcorn imports, so it is unit-testable without
 * a database or a backup destination.
 * @category saltcorn-admin-models
 * @module models/backup-retention
 */
export type BackupEntry = {
    /** Object key (S3) or filename (local / SFTP) */
    key: string;
    /** Backup timestamp (LastModified / file mtime) */
    date: Date;
};
export type RetentionPolicy = {
    keep_daily: number;
    keep_weekly: number;
    keep_monthly: number;
    keep_yearly: number;
    keep_min: number;
};
/**
 * Returns the subset of `entries` that should be deleted under `policy`.
 * Entries not returned are retained.
 * @param entries backup entries (any order)
 * @param policy how many backups to keep per tier
 * @returns the deletion candidates
 */
export declare const selectBackupsToDelete: (entries: BackupEntry[], policy: RetentionPolicy) => BackupEntry[];
/**
 * Group entries by tenant so each tenant gets its own GFS ladder.
 *
 * Backup filenames follow `${prefix}${site_or_tenant}-${date}.zip`
 * (see create_backup()). The grouping key is the basename with the
 * trailing `-<date>.zip` stripped; entries that do not match the
 * pattern fall into their full basename as a conservative default
 * (they are then subject to keep_min within their own group).
 * @param entries backup entries
 * @returns entries grouped by tenant key
 */
export declare const groupByTenant: (entries: BackupEntry[]) => Map<string, BackupEntry[]>;
/**
 * Convenience wrapper: apply the policy per tenant group and return
 * the union of deletion candidates.
 * @param entries backup entries across all tenants
 * @param policy how many backups to keep per tier
 * @returns the deletion candidates
 */
export declare const selectBackupsToDeleteGrouped: (entries: BackupEntry[], policy: RetentionPolicy) => BackupEntry[];
//# sourceMappingURL=backup-retention.d.ts.map