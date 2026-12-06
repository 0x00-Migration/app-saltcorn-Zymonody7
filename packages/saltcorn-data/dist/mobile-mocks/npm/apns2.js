"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Errors = exports.PushType = exports.Priority = exports.Host = exports.SilentNotification = exports.Notification = exports.ApnsClient = void 0;
// Mobile mock for "apns2". Stubs satisfy the ESM named imports in the bundled
// @saltcorn/data; Apple push delivery is handled natively on mobile. The export
// surface mirrors the real package (Host/Priority/PushType/Errors are value
// enums that calling code may dereference, so we keep their real shapes).
class ApnsClient {
    constructor(_options) { }
    send(_notification) {
        throw new Error("apns2 may not be used in a mobile enviroment");
    }
}
exports.ApnsClient = ApnsClient;
class Notification {
    constructor(_deviceToken, _options) { }
}
exports.Notification = Notification;
class SilentNotification {
    constructor(_deviceToken, _options) { }
}
exports.SilentNotification = SilentNotification;
exports.Host = {
    production: "api.push.apple.com",
    development: "api.sandbox.push.apple.com",
};
exports.Priority = {
    immediate: 10,
    throttled: 5,
    low: 1,
};
exports.PushType = {
    alert: "alert",
    background: "background",
    voip: "voip",
    complication: "complication",
    fileprovider: "fileprovider",
    mdm: "mdm",
    liveactivity: "liveactivity",
    location: "location",
    pushtotalk: "pushtotalk",
};
exports.Errors = {};
//# sourceMappingURL=apns2.js.map