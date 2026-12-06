"use strict";
// Mobile mock for the mail queue. Queuing/sending email is server-only; expose
// the class surface (webpack statically validates ESM named imports) with
// runtime-safe no-op statics that are never reached on mobile.
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailQueue = void 0;
class MailQueue {
    static async handleNotification(_o, _user) { }
    static async emptyQueue(_user) { }
    static async loadNotifications(_userId, _sendStatus) {
        return [];
    }
    static getPassedDelay(_notifications) {
        return false;
    }
}
exports.MailQueue = MailQueue;
//# sourceMappingURL=mail_queue.js.map