import type Notification from "../notification.js";
import admin from "firebase-admin";
import { ApnsClient } from "apns2";
type PushMessageHelperConfig = {
    icon?: string;
    badge?: string;
    vapidPublicKey?: string;
    vapidPrivateKey?: string;
    vapidEmail?: string;
    pushNotificationIcon?: string;
    pushNotificationBadge?: string;
    firebase?: {
        jsonPath: string;
        jsonContent: any;
    };
    apns?: {
        signingKeyId: string;
        signingKey: string;
        teamId: string;
        appId: string;
        provisioningProfile: string;
    };
    notificationSubs?: Record<string, Array<WebPushSubscription | MobileSubscription>>;
    syncSubs?: Record<string, Array<MobileSubscription>>;
};
export type WebPushSubscription = {
    type: "web-push";
    endpoint: string;
    keys: {
        p256dh: string;
        auth: string;
    };
};
export type MobileSubscription = {
    type: "fcm-push" | "apns-push";
    token: string;
    deviceId: string;
    apnsEnvironment?: "development" | "production";
};
/**
 * PushMessageHelper Class
 * @category saltcorn-data
 * @module models/internal/push_message_helper
 * @subcategory models
 */
export declare class PushMessageHelper {
    vapidPublicKey?: string;
    vapidPrivateKey?: string;
    vapidEmail?: string;
    icon?: string;
    badge?: string;
    firebase?: {
        jsonPath: string;
        jsonContent: any;
    };
    firebaseApp?: admin.app.App | null;
    apns?: {
        teamId: string;
        signingKey: string;
        signingKeyId: string;
        appId: string;
    };
    apnsClientProd?: ApnsClient;
    apnsClientDev?: ApnsClient;
    state: any;
    notificationSubs: Record<string, Array<WebPushSubscription | MobileSubscription>>;
    syncSubs: Record<string, Array<MobileSubscription>>;
    private syncQueued;
    private syncTimer;
    private lastSyncSentAt;
    private readonly syncDebounceMs;
    private readonly minSyncIntervalMs;
    /**
     * normal first init
     * @param config - PushMessageHelper configuration
     */
    constructor(config: PushMessageHelperConfig);
    /**
     * factory
     * @param config
     */
    static createInstance(): Promise<PushMessageHelper>;
    /**
     * will be used when a config changes (no complete re-init)
     */
    refreshInstance(): Promise<void>;
    /**
     * Sends a notification to all subscriptions.
     * @param {Notification} notification - The notification to send.
     */
    pushNotification(notification: Notification): Promise<void>;
    /**
     * queue a sync or do nothing if already queued
     * @returns true if queued
     */
    queuePushSync(): boolean;
    /**
     * Sends a sync push to all sync subscriptions.
     * APNS or FCM
     */
    pushSync(): Promise<void>;
    private removeStaleTokens;
    private flushSyncQueue;
    private webPush;
    private fcmPush;
    private apnsPush;
    private initFCMApp;
    private apnsClientFor;
    private initApnsClient;
}
export {};
//# sourceMappingURL=push_message_helper.d.ts.map