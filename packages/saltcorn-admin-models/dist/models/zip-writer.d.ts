import { Readable, Writable } from "stream";
export type ZipWriterOptions = {
    /** encrypt entries with the traditional zip password scheme */
    password?: string;
    /** deflate level, 0-9. 5 trades a little size for a lot of speed */
    level?: number;
    /** size at which an entry is written in zip64 format. Tests lower it */
    zip64Threshold?: number;
    /**
     * How much of an entry of unknown size is read before committing to a
     * format. Entries that end within this are written in the classic format,
     * which every reader understands; longer ones get zip64.
     */
    probeLimit?: number;
};
export declare class ZipStreamWriter {
    private out;
    private password?;
    private level;
    private zip64Threshold;
    private probeLimit;
    private offset;
    private entries;
    private names;
    constructor(out: Writable, options?: ZipWriterOptions);
    /** Write to the output, respecting its backpressure */
    private put;
    /**
     * Zip entry names are always forward-slash separated and never absolute.
     * A duplicate name would make the archive ambiguous, so it is an error.
     */
    private entryName;
    /**
     * The local file header. When an entry is zip64 the header carries a
     * zip64 extra field with placeholder sizes, which is what tells a reader
     * that the trailing data descriptor has 8-byte sizes.
     */
    private localHeader;
    /** The data descriptor written after an entry's data */
    private dataDescriptor;
    /**
     * Add an entry whose contents come from a stream.
     *
     * Whether an entry is zip64 has to be settled before any of its data is
     * written, so a source of unknown length is read ahead of up to
     * `probeLimit` bytes to find out which it is.
     *
     * @param options.sizeHint how large the source is known to be, if it is
     */
    addStream(name: string, source: Readable, options?: {
        sizeHint?: number;
        mode?: number;
        mtime?: Date;
    }): Promise<void>;
    /** Add an entry from content held in memory */
    addBuffer(name: string, data: Buffer, options?: {
        mode?: number;
        mtime?: Date;
    }): Promise<void>;
    /** Add an entry read from a file on disk. The file is streamed. */
    addFile(name: string, localPath: string): Promise<void>;
    /** Add a directory entry */
    addDirectory(name: string, options?: {
        mode?: number;
        mtime?: Date;
    }): Promise<void>;
    /** The central directory record of one entry */
    private centralHeader;
    /**
     * Write the central directory and the end of central directory records.
     * The writer cannot be used afterwards.
     */
    finalize(): Promise<void>;
}
//# sourceMappingURL=zip-writer.d.ts.map