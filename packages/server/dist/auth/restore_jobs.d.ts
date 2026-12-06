type RestoreProgress = {
    status: "progress";
    message: string;
    ts?: number;
} | {
    status: "done";
} | {
    status: "error";
    message: string;
} | {
    status: "password_required";
};
declare const JOB_ID_RE: RegExp;
declare const getRestoreJobStatus: (jobId: string) => Promise<RestoreProgress | null>;
type JobRunner = (onLog: (msg: string) => void) => Promise<void>;
/**
 * Runs a job in the background and returns a job id right away.
 * Progress updates are pushed live to the browser over socket.io,
 * and also written to a tmp file so a client can poll for them if its
 * websocket isn't working.
 * @param run does the work, calls onLog for progress, throws on failure
 * @param jobId reuse an existing job id, otherwise a fresh one is minted
 * @returns job id
 */
declare const startJob: (run: JobRunner, jobId?: string) => Promise<string>;
/**
 * Starts a backup restore in the background, see startJob.
 * @param fnm path to the (already uploaded) backup zip
 * @param restoreFirstUser
 * @param password
 * @param jobId reuse an existing job id (e.g. on a password retry),
 *   otherwise a fresh one is minted
 * @returns job id
 */
declare const startRestoreJob: (fnm: string, restoreFirstUser: boolean, password?: string, jobId?: string) => Promise<string>;
export { startJob, startRestoreJob, getRestoreJobStatus, JOB_ID_RE };
//# sourceMappingURL=restore_jobs.d.ts.map