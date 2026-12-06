/**
 * File Database Access Layer
 * @category saltcorn-data
 * @module models/file
 * @subcategory models
 */
import type { Where, SelectOptions, Row, PartialSome } from "@saltcorn/db-common/internal";
import type User from "./user.js";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
/**
 * File Descriptor class
 *
 * Architecture tips:
 * 1. Physically Saltcorn stores files on local filesystem of the server, where Saltcorn runs.
 * 2. The path to file store is defined in db.connectObj.file_store.
 * 3. List of files stored in _sc_files table in Saltcorn database.
 * 4. Each tenant has own file list and file storage.
 * 5. This class provides file descriptor and basic functions to manipulate with files.
 * @category saltcorn-data
 */
declare class File {
    static fixed_user: User | undefined;
    static sandbox_dir: string | undefined;
    filename: string;
    location: string;
    mime_super: string;
    mime_sub: string;
    uploaded_at: Date;
    size_kb: number;
    id?: number;
    user_id?: number;
    min_role_read: number;
    s3_store: boolean;
    isDirectory: boolean;
    /**
     * Constructor
     * @param o {object}
     */
    constructor(o: FileCfg);
    /**
     * Select list of file descriptors
     * @param where
     * @param selectopts
     * @returns {Promise<*>}
     */
    static find(where?: Where, selectopts?: SelectOptions): Promise<Array<File>>;
    static findImagesForBuilder(): Promise<Array<{
        id: string;
        filename: string;
        location: string;
    }>>;
    static normalise(fpath: string): string;
    static normalise_in_base(trusted_base: string, ...unsafe_paths: string[]): string | null;
    /**
     * If a sandbox directory is configured on this (sub)class (via
     * File.subClass({ sandbox_dir })), ensure that the given absolute path lies
     * inside the sandbox directory (or is the sandbox directory itself). This is
     * used to confine untrusted code to a directory tree: any File method that
     * touches the filesystem routes the path it is about to access through this
     * guard. Throws if the path escapes the sandbox.
     *
     * Symlinks are resolved (on the longest existing prefix of the path) so that
     * a symlink inside the sandbox cannot be used to read or write outside of it.
     *
     * When no sandbox_dir is set this is a no-op and returns the path unchanged.
     * @param p absolute filesystem path that is about to be accessed
     * @returns the resolved path
     */
    static check_sandbox(p: string): string;
    /**
     * Instance-level sandbox guard. Reads the sandbox_dir from this instance's
     * (sub)class so that File instances created from a sandboxed subclass cannot
     * be used to access files outside the sandbox.
     * @param p path to check, defaults to this.location
     */
    private check_sandbox;
    static isAbsoluteURL(value?: string): boolean;
    static fieldValueFromRelative(relPath?: string): string;
    static relativePathFromFieldValue(value?: string): string | null;
    static normalizeFieldValueInput(value?: string): string;
    static pathToServeUrl(value?: string, opts?: {
        download?: boolean;
        filename?: string;
        targetPrefix?: string;
        preferDirect?: boolean;
    }): string;
    static rootFolder(): Promise<File>;
    static absPathToServePath(absPath: string | number): string;
    get absolutePath(): string;
    /**
     * get all directories in the root folder (tenant root dir for multi-tenant)
     * @param ignoreCache if a cache exists, ignore it
     * @returns
     */
    static allDirectories(ignoreCache?: boolean): Promise<Array<File>>;
    static buildDirCache(): Promise<void>;
    static reallyBuildDirCache(): Promise<void>;
    static getDirCache(): File[] | "building" | null;
    static destroyDirCache(): void;
    private static findInS3;
    private static findOneS3;
    private static fileFromS3Head;
    private static directoryFromS3Path;
    private static relativeS3Path;
    is_symlink(): Promise<boolean>;
    static nameToMimeType(filepath: string): string | false;
    static subClassIfTenant(): typeof File;
    static subClass({ user, sandbox_dir, }?: {
        user?: User;
        sandbox_dir?: string;
    }): typeof File;
    static from_file_on_disk(name: string, absoluteFolder: string): Promise<File>;
    /**
     * Select one file descriptor
     *
     * @param where
     * @returns {Promise<File|null>}
     */
    static findOne(where: Where | string): Promise<File | null>;
    /**
     * Create new folder
     * @param name
     * @param inFolder
     */
    static new_folder(name: string, inFolder?: string): Promise<void>;
    /**
     * Get path to serve
     */
    get path_to_serve(): string;
    get field_value(): string;
    /**
     * Get current folder
     */
    get current_folder(): string;
    /**
     * Update File descriptor
     *
     * @param id - primary key
     * @param row - row data
     * @returns {Promise<void>} no returns
     */
    static update(id: number, row: Row): Promise<void>;
    /**
     * Set Min Role to read for file
     * @param min_role_read target Role for file to read
     */
    set_role(min_role_read: number): Promise<void>;
    /**
     * Set user for file
     * @param user_id target user_id
     */
    set_user(user_id: number): Promise<void>;
    private persistS3Metadata;
    /**
     * Rename file
     * @param filenameIn target file name
     */
    rename(filenameIn: string): Promise<void>;
    /**
     *
     * @param from
     * @param to
     */
    static update_table_references(from: string, to: string): Promise<void>;
    /**
     * Move file to other folder
     * @param newFolder target folder for file
     */
    move_to_dir(newFolder: string): Promise<void>;
    /**
     * Get absolute path to new file in db.connectObj.file_store.
     *
     * @param suggest - path to file inside file store. If undefined that autogenerated uudv4 is used.
     * @param renameIfExisting
     * @returns {string} - path to file
     */
    static get_new_path(suggest?: string, renameIfExisting?: boolean): string;
    /**
     * Ensure that file_store path is physically exists in file system.
     * In reality just recursively creates full absolute path to db.connectObj.file_store.
     *
     * @returns {Promise<void>}
     */
    static ensure_file_store(tenant_name?: string): Promise<void>;
    /**
     * Create new file
     * @param file
     * @param user_id
     * @param min_role_read
     * @param folder
     * @returns
     */
    static from_req_files(file: {
        mimetype: string;
        name: string;
        mv: Function;
        size: number;
        s3object?: boolean;
    }, user_id: number | undefined, min_role_read?: number, folder?: string): Promise<File>;
    get_contents(encoding?: "utf8" | "base64" | "base64url" | "hex" | "ascii"): Promise<Buffer | string>;
    /**
     * Create new file
     * @param name
     * @param mimetype
     * @param contents
     * @param user_id
     * @param min_role_read
     * @param folder
     * @returns
     */
    static from_contents(name: string, mimetype: string, contents: string | Buffer | ArrayBuffer, user_id: number, min_role_read?: number, folder?: string): Promise<File>;
    overwrite_contents(contents: string | Buffer | ArrayBuffer): Promise<void>;
    /**
     * Delete file
     * @returns {Promise<{error}>}
     */
    delete(unlinker?: (arg0: File) => Promise<void>): Promise<{
        error: string;
    } | void>;
    /**
     * MIME type of the file
     * @type {string}
     */
    get mimetype(): string;
    /**
     * Create file
     * @param f
     * @returns {Promise<File>}
     */
    static create(f: FileCfg): Promise<File>;
    /**
     * This is a mobile-app function, it uploads a file to the saltcorn server.
     * @param file file to upload
     * @returns JSON response from POST 'file/upload'
     */
    static upload(file: {
        blob: Blob;
        fileObj: any;
    } | (Blob & {
        name?: string;
    })): Promise<any>;
    /**
     * Uploads a file that already exists on disk, e.g. one shared into the
     * app from another app.
     * @param path - local path of the file to upload
     * @param filename - name to give the uploaded file
     * @param mimeType - file's mime type
     */
    static uploadFromPath(path: string, filename: string, mimeType: string): Promise<any>;
    static set_xattr_of_existing_file(name: string, absoluteFolder: string, user: AbstractUser): Promise<void>;
}
declare namespace File {
    type FileCfg = {
        filename: string;
        location: string;
        uploaded_at: string | number | Date;
        size_kb: number;
        id?: number;
        user_id?: number;
        mime_super: string;
        mime_sub: string;
        min_role_read: number;
        s3_store?: boolean;
        isDirectory?: boolean;
    };
}
type FileCfg = PartialSome<File, "filename" | "location" | "uploaded_at" | "size_kb" | "mime_super" | "mime_sub" | "min_role_read">;
export default File;
//# sourceMappingURL=file.d.ts.map