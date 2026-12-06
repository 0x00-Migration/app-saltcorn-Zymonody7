/**
 * @category server
 * @module markup/forms
 * @subcategory markup
 */
import Role from "@saltcorn/data/models/role";
import { Req } from "@saltcorn/types/base_types";
/**
 * Edit Role form (for admin)
 * @param {object} opts
 * @param {string} opts.url
 * @param {Role} opts.current_role
 * @param {Role[]} opts.roles
 * @param {object} opts.req
 * @returns {Form}
 */
declare const editRoleForm: ({ url, current_role, roles, req, }: {
    url: string;
    current_role: number;
    roles: Role[];
    req: Req;
}) => string;
/**
 * File upload form (for admin)
 * @param {object} req
 * @param folder
 * @returns {Form}
 */
declare const fileUploadForm: (req: Req, folder?: string) => string;
/**
 * Get Wizard Card Title
 * @param {string} wizardTitle
 * @param {*} wf
 * @param {object} wfres
 * @returns {string}
 */
declare const wizardCardTitle: (wizardTitle: string, wf: any, wfres: any) => string;
export { editRoleForm, wizardCardTitle, fileUploadForm };
//# sourceMappingURL=forms.d.ts.map