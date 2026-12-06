"use strict";
// Mobile mock for models/email. Email delivery and MJML/prettier rendering are
// server-only and pull heavy dependencies, so they are excluded from the mobile
// bundle. The named exports below mirror the real module's surface (webpack
// statically validates ESM named imports) with runtime-safe no-ops — none of
// these are reached while rendering views on mobile.
Object.defineProperty(exports, "__esModule", { value: true });
exports.mjml2html = exports.loadAttachments = exports.getFileAggregations = exports.viewToEmailHtml = exports.send_verification_email = exports.getMailTransport = void 0;
const getMailTransport = () => null;
exports.getMailTransport = getMailTransport;
const send_verification_email = async (_user, _req, _opts) => false;
exports.send_verification_email = send_verification_email;
const viewToEmailHtml = async (_view, _state, _opts) => "";
exports.viewToEmailHtml = viewToEmailHtml;
const getFileAggregations = (_fields) => ({});
exports.getFileAggregations = getFileAggregations;
const loadAttachments = async (_fileFields, _row, _user) => [];
exports.loadAttachments = loadAttachments;
const mjml2html = (_mjmlMarkup, _opts) => ({
    html: "",
    errors: [],
});
exports.mjml2html = mjml2html;
//# sourceMappingURL=email.js.map