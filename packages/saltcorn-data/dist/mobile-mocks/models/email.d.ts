export declare const getMailTransport: () => any;
export declare const send_verification_email: (_user?: any, _req?: any, _opts?: any) => Promise<boolean>;
export declare const viewToEmailHtml: (_view?: any, _state?: any, _opts?: any) => Promise<string>;
export declare const getFileAggregations: (_fields?: any) => Record<string, any>;
export declare const loadAttachments: (_fileFields?: any, _row?: any, _user?: any) => Promise<any[]>;
export declare const mjml2html: (_mjmlMarkup?: string, _opts?: any) => any;
//# sourceMappingURL=email.d.ts.map