export declare class ApnsClient {
    constructor(_options?: any);
    send(_notification?: any): Promise<any>;
}
export declare class Notification {
    constructor(_deviceToken?: any, _options?: any);
}
export declare class SilentNotification {
    constructor(_deviceToken?: any, _options?: any);
}
export declare const Host: {
    production: string;
    development: string;
};
export declare const Priority: {
    immediate: number;
    throttled: number;
    low: number;
};
export declare const PushType: {
    alert: string;
    background: string;
    voip: string;
    complication: string;
    fileprovider: string;
    mdm: string;
    liveactivity: string;
    location: string;
    pushtotalk: string;
};
export declare const Errors: Record<string, string>;
//# sourceMappingURL=apns2.d.ts.map