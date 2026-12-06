import { EventEmitter } from "events";
import { PGlite } from "@electric-sql/pglite";
export declare function initPGlite(dataDir?: string, assetsDir?: string): Promise<PGlite>;
export declare class PGliteClient extends EventEmitter {
    private pgPromise;
    private releaseFn;
    processID: number;
    constructor(pgPromise: Promise<PGlite>, releaseFn: (() => void) | null);
    query(textOrConfig: any, paramsOrCb?: any, maybeCb?: any): Promise<any> | void;
    release(): void;
}
export declare class PGlitePool extends EventEmitter {
    private mutex;
    private connectObj;
    constructor(connectObj?: any);
    private getPg;
    query(textOrConfig: any, paramsOrCb?: any, maybeCb?: any): Promise<any> | void;
    connect(): Promise<PGliteClient>;
    end(): Promise<void>;
}
//# sourceMappingURL=pglite-pool.d.ts.map