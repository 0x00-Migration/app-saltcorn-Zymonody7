"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteObjectCommand = exports.GetObjectCommand = exports.PutObjectCommand = exports.S3Client = void 0;
// Mobile mock for "@aws-sdk/client-s3". S3 storage is server-only; the bundled
// @saltcorn/data imports the package as a whole and only dereferences it lazily.
class S3Client {
    constructor(_config) { }
    send(_command) {
        throw new Error("@aws-sdk/client-s3 may not be used in a mobile enviroment");
    }
}
exports.S3Client = S3Client;
class PutObjectCommand {
    constructor(_input) { }
}
exports.PutObjectCommand = PutObjectCommand;
class GetObjectCommand {
    constructor(_input) { }
}
exports.GetObjectCommand = GetObjectCommand;
class DeleteObjectCommand {
    constructor(_input) { }
}
exports.DeleteObjectCommand = DeleteObjectCommand;
//# sourceMappingURL=aws-sdk-client-s3.js.map