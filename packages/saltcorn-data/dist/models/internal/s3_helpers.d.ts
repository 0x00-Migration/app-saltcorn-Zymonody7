type MetadataInput = {
    min_role_read?: number;
    user_id?: number;
    mime_super?: string;
    mime_sub?: string;
    filename?: string;
};
type MetadataOutput = MetadataInput;
export type S3ListResult = {
    key: string;
    relativePath: string;
    size: number;
    lastModified?: Date;
};
export type S3HeadResult = S3ListResult & {
    metadata: MetadataOutput;
    contentType?: string;
};
export declare const isS3Enabled: () => boolean;
export declare const relativeKeyToPath: (key: string) => string;
export declare const buildKeyFromRelative: (relPath?: string) => string;
export declare const getResolvedBucket: () => string | undefined;
export declare const getS3Client: () => any;
export declare const listS3Folder: (folder?: string, opts?: {
    recursive?: boolean;
}) => Promise<{
    files: S3ListResult[];
    directories: string[];
}>;
export declare const headObject: (relPath: string) => Promise<S3HeadResult | null>;
export declare const setObjectMetadata: (relPath: string, metadata: MetadataInput) => Promise<void>;
export declare const copyObject: (fromRelPath: string, toRelPath: string, opts?: {
    metadata?: MetadataInput;
}) => Promise<void>;
export declare const deleteObject: (relPath: string) => Promise<void>;
export declare const uploadBuffer: (relPath: string, buffer: Buffer, mimetype: string, metadata: MetadataInput) => Promise<void>;
export declare const downloadBuffer: (relPath: string) => Promise<Buffer>;
export declare const getSignedFileUrl: (relPath: string, opts?: {
    download?: boolean;
    filename?: string;
    expiresIn?: number;
}) => Promise<string>;
export declare const getPublicFileUrl: (relPath: string, opts?: {
    download?: boolean;
    filename?: string;
}) => string;
export declare const getServeUrl: (relPath: string, opts?: {
    download?: boolean;
    filename?: string;
}) => Promise<string>;
export declare const publicUrlToRelativePath: (url?: string) => string | null;
export {};
//# sourceMappingURL=s3_helpers.d.ts.map