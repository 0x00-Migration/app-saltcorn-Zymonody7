import type Notification from "../notification.js";
import type User from "../user.js";
/**
 * Mail Queue class
 */
export declare class MailQueue {
    /**
     *
     * @param notification Notification
     */
    static handleNotification(notification: Notification, user: User): Promise<void>;
    /**
     * calc time since last sent
     * @param notifications
     * @returns
     */
    static getPassedDelay(notifications: Notification[]): number;
    static emptyQueue(user: User): Promise<any>;
    static loadNotifications(userId: number, sendStatus?: string): Promise<any>;
    private static scheduleSend;
    private static setSendStatus;
    private static send;
}
//# sourceMappingURL=mail_queue.d.ts.map