import type { Where, SelectOptions, PartialSome } from "@saltcorn/db-common/internal";
/**
 * Notification Class
 * @category saltcorn-data
 */
declare class Notification {
    id?: number;
    created: Date;
    title: string;
    body?: string;
    link?: string;
    user_id: number;
    read: boolean;
    send_status?: "pending" | "sent";
    /**
     * Notification constructor
     * @param {object} o
     */
    constructor(o: NotificationCfg | Notification);
    /**
     * @param {*} where
     * @param {*} selectopts
     * @returns {Notificatio[]}
     */
    static find(where: Where, selectopts?: SelectOptions): Promise<Notification[]>;
    /**
     * @param {*} where
     * @returns {Notification}
     */
    static findOne(where: Where): Promise<Notification>;
    static create(notin: NotificationCfg): Promise<Notification>;
    mark_as_read(): Promise<void>;
    static mark_as_read(where: Where): Promise<void>;
    delete(): Promise<void>;
    static deleteRead(user_id: number): Promise<void>;
    static count(where: Where): Promise<number>;
}
type NotificationCfg = PartialSome<Notification, "title" | "user_id">;
export default Notification;
//# sourceMappingURL=notification.d.ts.map