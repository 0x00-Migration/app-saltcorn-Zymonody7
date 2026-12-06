export declare const DEFAULT_TIMEOUT_MS = 30000;
/**
 * A named lock that stays held until you release it, e.g. one workflow run
 * holding a lock across several steps. For a single critical section, use
 * the withLock() helper below instead.
 */
export declare class MultiNodeMutex {
    private lockConnections;
    /**
     * Acquire a lock that stays held until release() (or releaseAll()) is
     * called. Re-entrant: acquiring a name already held by this
     * MultiNodeMutex is a no-op.
     *
     * @param opts.timeoutMs - throw if the lock isn't acquired within this
     *   many milliseconds. Defaults to DEFAULT_TIMEOUT_MS if not given.
     */
    acquire(name: string, opts?: {
        timeoutMs?: number;
    }): Promise<void>;
    /** Release a lock acquired with acquire(). No-op if not held. */
    release(name: string): Promise<void>;
    /**
     * Release every lock still held. Call in a finally block around a run's
     * execution so an error, finish, or pause never leaves a lock - and its
     * dedicated connection - stuck open. One lock failing to release doesn't
     * stop the rest from being attempted; any failures are thrown together
     * once all locks have been tried.
     */
    releaseAll(): Promise<void>;
    /**
     * Run fn() while holding an exclusive lock named `name`, released as soon
     * as fn() returns or throws.
     *
     * @param name - lock name; shared names are mutually exclusive across nodes
     * @param fn - critical section to run while the lock is held
     * @param opts.timeoutMs - see acquire()
     */
    withLock<T>(name: string, fn: () => Promise<T>, opts?: {
        timeoutMs?: number;
    }): Promise<T>;
}
//# sourceMappingURL=multi_node_mutex.d.ts.map