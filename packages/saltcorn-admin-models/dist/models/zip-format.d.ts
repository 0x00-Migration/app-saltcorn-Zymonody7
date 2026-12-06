export declare const LOCAL_SIG = 67324752;
export declare const CENTRAL_SIG = 33639248;
export declare const DESCRIPTOR_SIG = 134695760;
export declare const EOCD_SIG = 101010256;
export declare const ZIP64_EOCD_SIG = 101075792;
export declare const ZIP64_LOCATOR_SIG = 117853008;
export declare const LOCAL_HEADER_SIZE = 30;
export declare const CENTRAL_HEADER_SIZE = 46;
export declare const EOCD_SIZE = 22;
export declare const ZIP64_EOCD_SIZE = 56;
export declare const ZIP64_LOCATOR_SIZE = 20;
/** general purpose bit flags */
export declare const FLAG_ENCRYPTED = 1;
export declare const FLAG_DESCRIPTOR = 8;
export declare const FLAG_UTF8 = 2048;
export declare const METHOD_STORED = 0;
export declare const METHOD_DEFLATED = 8;
export declare const UINT16_MAX = 65535;
export declare const UINT32_MAX = 4294967295;
/** extra field header id of the zip64 extended information field */
export declare const ZIP64_EXTRA_ID = 1;
/**
 * Entries at least this large are written in zip64 format. The threshold is
 * below the 4 GiB limit of the 32-bit size fields because the writer has to
 * commit to a format before it knows the exact sizes: it only knows how big
 * the source was when it started, and deflate can add a little.
 */
export declare const ZIP64_THRESHOLD = 4026531840;
/**
 * CRC-32 of a chunk, continuing from the value of the previous chunk.
 * zlib's native implementation is used where available (node 20.15+).
 */
export declare const crc32: (data: Buffer, previous?: number) => number;
/**
 * The traditional PKWARE ("ZipCrypto") stream cipher, as produced by
 * `zip -P` and understood by every zip reader. It is weak by modern
 * standards, but it is what the zip format offers without going outside the
 * standard, and what Saltcorn backups have always used.
 *
 * The cipher is stateful across the whole entry, so one instance encrypts one
 * entry, chunk by chunk.
 */
export declare class ZipCrypto {
    private keys;
    constructor(password: string);
    private updateKeys;
    private nextKeyByte;
    encrypt(data: Buffer): Buffer;
}
/** MS-DOS date and time fields for a timestamp */
export declare const dosDateTime: (d: Date) => {
    time: number;
    date: number;
};
/** Write a 64-bit unsigned integer */
export declare const writeUInt64: (buf: Buffer, value: number, offset: number) => void;
//# sourceMappingURL=zip-format.d.ts.map