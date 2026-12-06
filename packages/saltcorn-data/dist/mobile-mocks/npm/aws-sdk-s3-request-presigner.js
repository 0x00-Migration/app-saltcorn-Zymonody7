"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSignedUrl = void 0;
// Mobile mock for "@aws-sdk/s3-request-presigner". S3 presigning is server-only.
const getSignedUrl = async (_client, _command, _options) => {
    throw new Error("@aws-sdk/s3-request-presigner may not be used in a mobile enviroment");
};
exports.getSignedUrl = getSignedUrl;
//# sourceMappingURL=aws-sdk-s3-request-presigner.js.map