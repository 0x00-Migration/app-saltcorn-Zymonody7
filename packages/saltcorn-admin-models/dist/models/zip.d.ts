import { Readable } from "stream";
/** Request sent from the main thread to the zip worker. */
export type ZipRequest = {
    id: number;
    cmd: "beginFile";
    path: string;
    password?: string;
} | {
    id: number;
    cmd: "beginStream";
    password?: string;
} | {
    id: number;
    cmd: "addBuffer";
    entryName: string;
    data: Uint8Array;
} | {
    id: number;
    cmd: "addLocalFile";
    entryName: string;
    localPath: string;
} | {
    id: number;
    cmd: "addDirectory";
    entryName: string;
} | {
    id: number;
    cmd: "beginEntry";
    entryName: string;
} | {
    id: number;
    cmd: "entryChunk";
    data: Uint8Array;
} | {
    id: number;
    cmd: "endEntry";
} | {
    id: number;
    cmd: "finish";
};
/** Reply sent from the zip worker back to the main thread. */
export type ZipResponse = {
    id: number;
    ok: true;
    result?: any;
} | {
    id: number;
    ok: false;
    error: string;
};
/**
 * Builds a zip file, one entry at a time, on a worker thread.
 *
 * `finish` completes the archive and shuts the worker down; the builder
 * cannot be used afterwards.
 */
export declare class ZipBuilder {
    private worker;
    private closed;
    /** set when the archive is streamed to the caller rather than to a file */
    readonly stream?: Readable;
    private constructor();
    private static begin;
    /**
     * Build an archive at a path on disk. It is written where it belongs -
     * writing it elsewhere and moving it would fail across filesystems.
     *
     * @param password if non-empty, entries are encrypted with the traditional
     *   zip password scheme, as the system `zip -P` did
     */
    static toFile(path: string, password?: string): Promise<ZipBuilder>;
    /**
     * Build an archive into a readable stream, for destinations written over
     * the network (S3, SFTP) or straight to a browser, so that no copy is made
     * on the local disk. Read `stream` while adding entries: the archive is
     * produced as it is consumed.
     */
    static toStream(password?: string): Promise<ZipBuilder>;
    /** Add an entry from content held in memory */
    addBuffer(entryName: string, data: Buffer): Promise<void>;
    /** Add an entry from a file on disk. The worker streams it. */
    addLocalFile(entryName: string, localPath: string): Promise<void>;
    /**
     * Add an entry from a stream of content produced in the main thread, for
     * content too large to want as one buffer - a table dump, say. Each chunk
     * is acknowledged before the next is sent, so the producer runs no faster
     * than the archive is written.
     */
    addStream(entryName: string, source: Readable): Promise<void>;
    /** Add a directory entry. A trailing slash is added if missing. */
    addDirectory(entryName: string): Promise<void>;
    /** Complete the archive and close the worker */
    finish(): Promise<void>;
    /**
     * Abandon a half-built archive and close the worker. Any consumer of
     * `stream` is failed too, so a partial archive is never mistaken for a
     * complete one.
     */
    discard(cause?: any): Promise<void>;
}
//# sourceMappingURL=zip.d.ts.map