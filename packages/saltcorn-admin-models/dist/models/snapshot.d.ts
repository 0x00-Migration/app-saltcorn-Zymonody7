import type { Where, SelectOptions } from "@saltcorn/db-common/internal";
import { Pack } from "@saltcorn/types/base_types";
type SnapshotCfg = {
    id?: number;
    created: Date;
    pack?: Pack;
    hash: string;
    name?: string;
};
declare class Snapshot {
    id?: number;
    created: Date;
    pack?: Pack;
    hash: string;
    name?: string;
    /**
     * Library constructor
     * @param {object} o
     */
    constructor(o: SnapshotCfg | Snapshot);
    static find(where: Where, selectopts?: SelectOptions): Promise<Snapshot[]>;
    static findOne(where: Where): Promise<Snapshot | null>;
    static latest(): Promise<Snapshot | null>;
    static take_if_changed(name?: string): Promise<boolean>;
    restore_entity(type: string, name: string): Promise<undefined>;
    static entity_history(type: string, name: string, snapOffset?: number, batchSize?: number): Promise<{
        history: Snapshot[];
        hasMore: boolean;
    }>;
}
export default Snapshot;
//# sourceMappingURL=snapshot.d.ts.map