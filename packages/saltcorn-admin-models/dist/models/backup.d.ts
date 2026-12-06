import Plugin from "@saltcorn/data/models/plugin";
import { Readable } from "stream";
import { Row } from "@saltcorn/db-common";
declare const _default: {
    create_backup: (fnm?: string) => Promise<string>;
    backup_to_stream: <T>(consume: (body: Readable) => Promise<T>) => Promise<T>;
    backup_file_name: () => string;
    restore: (fnm: string, loadAndSaveNewPlugin: (plugin: Plugin) => void, restore_first_user?: boolean, password?: string, onLog?: (msg: string) => void) => Promise<string | void>;
    create_csv_from_rows: (rows: Row[], fnm: string) => Promise<void>;
    auto_backup_now: () => Promise<void>;
    create_pack_json: (withEventLog?: boolean, forSnapshot?: boolean) => Promise<object>;
    extract: (fnm: string, dir: string, password?: string) => Promise<void>;
};
export default _default;
//# sourceMappingURL=backup.d.ts.map