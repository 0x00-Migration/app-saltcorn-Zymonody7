/**
 * @category saltcorn-markup
 * @module form
 */
import type { AbstractForm as Form } from "@saltcorn/types/model-abstracts/abstract_form";
/**
 * @param form
 * @returns
 */
declare const renderFormLayout: (form: Form) => string;
/**
 * @param form
 * @param csrfToken0
 * @returns
 */
declare const renderForm: (form: Form | string, csrfToken0: string | boolean) => string;
declare const mkFormContentNoLayout: (form: Form, errors?: any) => string;
/**
 * @param form
 * @param csrfToken
 * @param errors
 * @returns
 */
declare const mkForm: (form: Form, csrfToken: string | boolean, errors?: any) => string;
export { renderForm, mkFormContentNoLayout, mkForm, renderFormLayout };
declare const _default: {
    renderForm: (form: Form | string, csrfToken0: string | boolean) => string;
    mkFormContentNoLayout: (form: Form, errors?: any) => string;
    mkForm: (form: Form, csrfToken: string | boolean, errors?: any) => string;
    renderFormLayout: (form: Form) => string;
};
export default _default;
//# sourceMappingURL=form.d.ts.map