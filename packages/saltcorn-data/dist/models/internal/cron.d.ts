/**
 * Minimal cron expression matcher.
 *
 * Supports the standard five fields
 * (minute hour day-of-month month day-of-week) with `*`, single values,
 * ranges (`a-b`), lists (`a,b,c`), steps (`a-b/n`, `a/n`, and a step on `*`),
 * three-letter month and weekday names, and the common `@hourly`-style macros.
 *
 * Expressions are evaluated in the server's local timezone, matching the
 * behaviour of system cron.
 *
 * @category saltcorn-data
 * @module models/internal/cron
 * @subcategory models
 */
/**
 * One parsed cron field. `any` is true only when the field was literally `*`,
 * which matters for the day-of-month/day-of-week rule in cronMatches.
 */
type CronField = {
    any: boolean;
    values: Set<number>;
};
export type CronSpec = {
    minute: CronField;
    hour: CronField;
    dayOfMonth: CronField;
    month: CronField;
    dayOfWeek: CronField;
};
/**
 * Parse a cron expression. Returns null if it is not valid.
 */
export declare const parseCron: (expr: string) => CronSpec | null;
/**
 * Is this a valid cron expression?
 */
export declare const isValidCron: (expr: string) => boolean;
/**
 * Does the expression fire at the minute containing this date?
 */
export declare const cronMatches: (spec: CronSpec, date: Date) => boolean;
/**
 * Does the expression fire at any point in [from, from + windowSeconds)?
 *
 * The minute containing `from` is only considered if `from` sits exactly on
 * the minute boundary: an occurrence earlier in that minute belongs to the
 * previous window, so counting it here would fire it twice.
 */
export declare const cronDueInWindow: (expr: string, from: Date, windowSeconds: number) => boolean;
export {};
//# sourceMappingURL=cron.d.ts.map