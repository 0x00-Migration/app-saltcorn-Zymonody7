export declare class MailQueue {
    static handleNotification(_o?: any, _user?: any): Promise<void>;
    static emptyQueue(_user?: any): Promise<void>;
    static loadNotifications(_userId?: number, _sendStatus?: string): Promise<any[]>;
    static getPassedDelay(_notifications?: any): boolean;
}
//# sourceMappingURL=mail_queue.d.ts.map