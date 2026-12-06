declare namespace _default {
    function middlewareSelect(req: any, res: any, next: any): Promise<void>;
    function middlewareTransform(req: any, res: any, next: any): Promise<void>;
    function serveObject(file: any, res: any, download: any): void;
    function redirectToObject(file: any, res: any, download: any): Promise<void>;
    function getObjectUrl(file: any, download: any): Promise<string>;
    function unlinkObject(file: any): void | Promise<void>;
}
export default _default;
//# sourceMappingURL=s3storage.d.ts.map