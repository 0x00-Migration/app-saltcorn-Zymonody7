/**
 * Action description
 * @category saltcorn-data
 * @module base-plugin/actions
 * @subcategory base-plugin
 */
import * as bufferPkg from "node:buffer";
import Table from "../models/table.js";
import User from "../models/user.js";
import { AbstractUser } from "@saltcorn/types/model-abstracts/abstract_user";
import { type GenObj } from "@saltcorn/types/common_types";
import type { Req, Res } from "@saltcorn/types/base_types";
import type { Row } from "@saltcorn/db-common/internal";
declare const _default: {
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    blocks: {
        disableInBuilder: boolean;
        disableInList: boolean;
        disableInWorkflow: boolean;
        description: string;
        configFields: {
            name: string;
            input_type: string;
        }[];
        /**
         * @type {base-plugin/actions~run_code}
         * @see base-plugin/actions~run_code
         */
        run: ({ row, table, channel, configuration, user, ...rest }: {
            row?: Row;
            table?: Table;
            channel?: string;
            configuration: {
                code: string;
                run_where: string;
            };
            user?: User | AbstractUser;
            [key: string]: any;
        }) => Promise<any>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    emit_event: {
        /**
         * @returns {object[]}
         */
        description: string;
        configFields: ({ table }: {
            table: Table;
        }) => Promise<({
            name: string;
            label: string;
            required: boolean;
            input_type: string;
            options: string[];
            type?: undefined;
            showIf?: undefined;
            help?: undefined;
            attributes?: undefined;
            sublabel?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                eventType: string[];
            };
            help: {
                topic: string;
            };
            required?: undefined;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
            sublabel?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                eventType: string[];
            };
            required: boolean;
            attributes: {
                options: string[];
                mode?: undefined;
                compact?: undefined;
                expression_type?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
            };
            help: {
                topic: string;
            };
            input_type?: undefined;
            options?: undefined;
            sublabel?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                compact: boolean;
                expression_type: string;
                table: string;
                nojoins: boolean;
                user: boolean;
                options?: undefined;
            };
            help: {
                topic: string;
            };
            required?: undefined;
            options?: undefined;
            type?: undefined;
            showIf?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<void>}
         */
        run: ({ row, configuration: { eventType, channel, payload }, user, }: {
            row: Row;
            configuration: {
                eventType: string;
                channel?: string;
                payload?: any;
            };
            user?: User | AbstractUser;
        }) => Promise<void>;
        namespace: string;
    };
    loop_rows: {
        /**
         * @returns {object[]}
         */
        description: string;
        configFields: () => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            attributes?: undefined;
            type?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                singleline: boolean;
                expression_type: string;
                calcOptions?: undefined;
                min?: undefined;
            };
            options?: undefined;
            type?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            sublabel: string;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            attributes: {
                calcOptions: (string | Record<string, string[]>)[];
                mode?: undefined;
                singleline?: undefined;
                expression_type?: undefined;
                min?: undefined;
            };
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            attributes: {
                min: number;
                mode?: undefined;
                singleline?: undefined;
                expression_type?: undefined;
                calcOptions?: undefined;
            };
            input_type?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: {
                label: string | undefined;
                value: number | null | undefined;
            }[];
            attributes?: undefined;
            type?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<void>}
         */
        run: ({ row, configuration: { table_name, where, limit, orderBy, orderDesc, trigger_id, interval, }, user, ...rest }: {
            row: Row;
            configuration: {
                table_name: string;
                where?: string;
                limit?: number;
                orderBy?: string;
                orderDesc?: boolean;
                trigger_id?: number;
                interval?: number;
            };
            user?: User | AbstractUser;
            [key: string]: unknown;
        }) => Promise<{}>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    webhook: {
        description: string;
        configFields: ({ table, mode }: {
            table: Table;
            mode: string;
        }) => Promise<({
            name: string;
            label: string;
            type: string;
            sublabel: string;
            required?: undefined;
            attributes?: undefined;
            showIf?: undefined;
            input_type?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
                mode?: undefined;
                compact?: undefined;
                expression_type?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
            };
            sublabel?: undefined;
            showIf?: undefined;
            input_type?: undefined;
        } | {
            name: string;
            label: string;
            showIf: {
                method: string[];
            };
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                compact: boolean;
                expression_type: string;
                table: string;
                nojoins: boolean;
                user: boolean;
                options?: undefined;
            };
            type?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            attributes: {
                options: string[];
                mode?: undefined;
                compact?: undefined;
                expression_type?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
            };
            sublabel?: undefined;
            required?: undefined;
            showIf?: undefined;
            input_type?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {string} opts.url
         * @param {object} opts.body
         * @returns {Promise<object>}
         */
        run: ({ row, user, table, configuration: { url, body, authorization, response_field, response_var, method, }, }: {
            row?: Row;
            user?: User | AbstractUser;
            table?: Table;
            configuration: {
                url: string;
                body?: string;
                authorization?: string;
                response_field?: string;
                response_var?: string;
                method?: string;
            };
        }) => Promise<{
            [x: string]: any;
        } | undefined>;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    find_or_create_dm_room: {
        /**
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: () => Promise<{
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
        }[]>;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {*} opts.table
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<object>}
         */
        run: ({ row, table, configuration: { viewname }, user, }: {
            row: Row;
            table?: Table;
            configuration: {
                viewname: string;
            };
            user: User;
        }) => Promise<{
            goto: string;
        }>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    send_email: {
        /**
         * @param {object} opts
         * @param {object} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ table, mode }: {
            table?: Table;
            mode?: string;
        }) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required?: undefined;
            fieldview?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required: boolean;
            fieldview?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            fieldview: string;
            required: boolean;
            sublabel?: undefined;
        })[] | ({
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            showIf?: undefined;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            showIf: {
                body_type: string[];
                to_email?: undefined;
            };
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            showIf: {
                body_type: string;
                to_email?: undefined;
            };
            type?: undefined;
            required?: undefined;
            attributes?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            required: boolean;
            options: string[];
            type?: undefined;
            attributes?: undefined;
            showIf?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            showIf: {
                to_email: string;
                body_type?: undefined;
            };
            type?: undefined;
            required?: undefined;
            attributes?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            showIf: {
                to_email: string;
                body_type?: undefined;
            };
            required?: undefined;
            attributes?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required?: undefined;
            attributes?: undefined;
            showIf?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            class: string;
            required: boolean;
            attributes?: undefined;
            showIf?: undefined;
            input_type?: undefined;
            options?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes?: undefined;
            showIf?: undefined;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            type: string;
            default: string;
            required?: undefined;
            attributes?: undefined;
            showIf?: undefined;
            class?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required?: undefined;
            attributes?: undefined;
            showIf?: undefined;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            sublabel: string;
            attributes: {
                options: string[];
            };
            required?: undefined;
            showIf?: undefined;
            input_type?: undefined;
            options?: undefined;
            class?: undefined;
            default?: undefined;
        })[]>;
        requireRow: boolean;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.table
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<object>}
         */
        run: ({ row, table, configuration: { body_type, body_field, viewname, subject, subject_formula, to_email, to_email_field, to_email_fixed, cc_email, bcc_email, only_if, attachment_path, disable_notify, confirm_field, body, locale, }, user, mode, }: {
            row: Row;
            table: Table;
            configuration: {
                body_type?: string;
                body_field?: string;
                viewname?: string;
                subject?: string;
                subject_formula?: string;
                to_email: string;
                to_email_field?: string;
                to_email_fixed?: string;
                cc_email?: string;
                bcc_email?: string;
                only_if?: string;
                attachment_path?: string;
                disable_notify?: boolean;
                confirm_field?: string;
                body?: string;
                locale?: string;
            };
            user: User;
            mode: string;
        }) => Promise<{
            [x: string]: boolean;
            notify?: undefined;
        } | {
            notify: string;
        } | undefined>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    insert_joined_row: {
        /**
         * @param {object} opts
         * @param {object} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ table }: any) => Promise<{
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: any;
        }[]>;
        disableInWorkflow: boolean;
        requireRow: boolean;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.table
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<object>}
         */
        run: ({ row, table, configuration: { joined_table }, user, }: {
            row: Row;
            table: Table;
            configuration: {
                joined_table: string;
            };
            user?: User | AbstractUser;
        }) => Promise<any>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    duplicate_row: {
        /**
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: () => never[];
        disableInWorkflow: boolean;
        requireRow: boolean;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.table
         * @param {*} opts.user
         * @returns {Promise<object>}
         */
        run: ({ row, table, user, }: {
            row: Row;
            table: Table;
            user?: User | AbstractUser;
        }) => Promise<void>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    recalculate_stored_fields: {
        /**
         * @param {object} opts
         * @param {object} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ table }: any) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            type?: undefined;
            showIf?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                table: any;
            } | {
                table?: undefined;
            };
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                table?: any;
                mode: string;
                singleline: boolean;
                expression_type: string;
            };
            options?: undefined;
            type?: undefined;
            showIf?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {object} opts.configuration
         * @returns {Promise<void>}
         */
        run: ({ table, row, configuration, user, }: {
            table?: Table;
            row?: Row;
            configuration: {
                table: string;
                only_triggering_row?: boolean;
                where?: string;
            };
            user?: User | AbstractUser;
        }) => Promise<{
            error: string;
        } | undefined>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    insert_any_row: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ mode, table }: any) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            attributes?: undefined;
            type?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                compact: boolean;
                expression_type: string;
                table: any;
                nojoins: boolean;
                user: boolean;
            };
            options?: undefined;
            type?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} [opts.table]
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @param {...*} [opts.rest]
         * @returns {Promise<object|boolean>}
         */
        run: ({ row, table, configuration, user, referrer, ...rest }: {
            row?: Row;
            table?: Table;
            configuration: {
                table: string;
                row_expr: string;
                id_variable?: string;
            };
            user?: User | AbstractUser;
            referrer?: string;
            [key: string]: any;
        }) => Promise<GenObj>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    modify_row: {
        description: string;
        configFields: ({ mode, when_trigger, table, }: {
            mode: string;
            when_trigger: string;
            table: Table;
        }) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                compact: boolean;
                expression_type: string;
                table: string;
                nojoins: boolean;
                user: boolean;
                options?: undefined;
                showIf?: undefined;
                singleline?: undefined;
            };
            type?: undefined;
            required?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
                mode?: undefined;
                compact?: undefined;
                expression_type?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
                showIf?: undefined;
                singleline?: undefined;
            };
            sublabel?: undefined;
            input_type?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
                showIf: {
                    where: string;
                };
                mode?: undefined;
                compact?: undefined;
                expression_type?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
                singleline?: undefined;
            };
            sublabel?: undefined;
            input_type?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            attributes: {
                mode: string;
                singleline: boolean;
                expression_type: string;
                compact?: undefined;
                table?: undefined;
                nojoins?: undefined;
                user?: undefined;
                options?: undefined;
                showIf?: undefined;
            };
            required: boolean;
            showIf: {
                where: string;
            };
            sublabel?: undefined;
            type?: undefined;
        })[]>;
        requireRow: boolean;
        run: ({ row, table, configuration: { row_expr, where, select_table, query }, user, ...rest }: {
            row?: Row;
            table?: Table;
            configuration: {
                row_expr: string;
                where?: string;
                select_table?: string;
                query?: string;
            };
            user?: User | AbstractUser;
            [key: string]: any;
        }) => Promise<import("@saltcorn/types/common_types").ErrorMessage | {
            set_fields: any;
        } | undefined>;
        namespace: string;
    };
    delete_rows: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ mode, table, when_trigger }: any) => Promise<({
            name: string;
            label: string;
            type: string;
            sublabel?: undefined;
            input_type?: undefined;
            showIf?: undefined;
            options?: undefined;
            attributes?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            showIf: {
                delete_triggering_row: boolean;
            } | undefined;
            options: string[];
            type?: undefined;
            attributes?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            attributes: {
                table?: any;
                mode: string;
                singleline: boolean;
                expression_type: string;
            };
            sublabel: string;
            required: boolean;
            showIf: {
                delete_triggering_row: boolean;
            } | undefined;
            type?: undefined;
            options?: undefined;
        })[]>;
        run: ({ row, table, configuration: { delete_triggering_row, delete_where, table_name }, user, ...rest }: {
            row?: Row;
            table?: Table;
            configuration: {
                delete_triggering_row?: boolean;
                delete_where?: string;
                table_name?: string;
            };
            user?: User | AbstractUser;
            [key: string]: any;
        }) => Promise<{}>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    navigate: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ table }: {
            table: Table;
        }) => Promise<({
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            showIf?: undefined;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            help?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            showIf: {
                nav_action: string[];
            };
            sublabel: string;
            attributes?: undefined;
            input_type?: undefined;
            options?: undefined;
            help?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
            showIf: {
                nav_action: string;
            };
            type?: undefined;
            required?: undefined;
            attributes?: undefined;
            sublabel?: undefined;
            help?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            attributes: {
                table?: string | undefined;
                mode: string;
                singleline: boolean;
                expression_type: string;
                options?: undefined;
            };
            showIf: {
                nav_action: string[];
            };
            sublabel: string;
            help: {
                topic: string;
                context: {
                    srcTable: string;
                } | {
                    srcTable?: undefined;
                };
                dynContext: string[];
            };
            type?: undefined;
            required?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                nav_action: string[];
            };
            required?: undefined;
            attributes?: undefined;
            sublabel?: undefined;
            input_type?: undefined;
            options?: undefined;
            help?: undefined;
        })[]>;
        run: ({ row, user, configuration: { nav_action, url, state_formula, new_tab, view, page, in_popup, }, req, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                nav_action: string;
                url?: string;
                state_formula?: string;
                new_tab?: boolean;
                view?: string;
                page?: string;
                in_popup?: boolean;
            };
            req?: Req;
        }) => Promise<{
            target?: string | undefined;
            popup?: undefined;
            eval_js?: undefined;
            reload_page?: undefined;
        } | {
            popup: string;
            eval_js?: undefined;
            reload_page?: undefined;
        } | {
            eval_js: string;
            popup?: undefined;
            reload_page?: undefined;
        } | {
            reload_page: boolean;
            popup?: undefined;
            eval_js?: undefined;
        } | undefined>;
        namespace: string;
    };
    step_control_flow: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        disableInWorkflow: boolean;
        configFields: ({
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            showIf: {
                control_action: string[];
            };
            attributes?: undefined;
        })[];
        run: ({ row, user, configuration: { control_action, step }, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                control_action: string;
                step?: string;
            };
        }) => Promise<{
            halt_steps: boolean;
            goto_step?: undefined;
            clear_return_values?: undefined;
        } | {
            goto_step: string | undefined;
            halt_steps?: undefined;
            clear_return_values?: undefined;
        } | {
            clear_return_values: boolean;
            halt_steps?: undefined;
            goto_step?: undefined;
        } | undefined>;
        namespace: string;
    };
    form_action: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        requireRow: boolean;
        configFields: {
            name: string;
            label: string;
            input_type: string;
            required: boolean;
            attributes: {
                explainers: {
                    RequestSubmit: string;
                    Submit: string;
                    Save: string;
                    Reset: string;
                    "Submit with Ajax": string;
                    "Ajax Save Form Data": string;
                };
            };
            options: string[];
        }[];
        run: ({ row, table, user, req, configuration: { form_action }, ...rest }: {
            row?: Row;
            table: Table;
            user?: User | AbstractUser;
            req?: Req;
            configuration: {
                form_action: string;
            };
            [key: string]: any;
        }) => Promise<import("@saltcorn/types/common_types").ErrorMessage | {
            eval_js: string;
            notify_success?: undefined;
            set_fields?: undefined;
        } | {
            notify_success: string;
            set_fields: {
                [x: string]: any;
            };
            eval_js?: undefined;
        } | {
            notify_success: string;
            eval_js?: undefined;
            set_fields?: undefined;
        }>;
        namespace: string;
    };
    copy_to_clipboard: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        requireRow: boolean;
        configFields: {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required: boolean;
        }[];
        run: ({ row, table, user, req, configuration: { text_template }, ...rest }: {
            row?: Row;
            table?: Table;
            user?: User | AbstractUser;
            req?: Req;
            configuration: {
                text_template?: string;
            };
            [key: string]: any;
        }) => Promise<{
            eval_js: string;
        }>;
        namespace: string;
    };
    toast: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            sublabel?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            sublabel: string;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            sublabel: string;
            required?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            required?: undefined;
            attributes?: undefined;
            sublabel?: undefined;
        })[];
        run: ({ row, user, configuration: { type, notify_type, text, title, remove_delay }, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                type?: string;
                notify_type?: string;
                text: string;
                title?: string;
                remove_delay?: number;
            };
        }) => Promise<{
            error: string;
        } | {
            notify_success: string;
        } | {
            notify: string;
            notify_type: string;
        } | {
            notify: string;
        }>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    run_js_code: {
        /**
         * @param {object} opts
         * @param {object} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configuration_summary: (cfg?: GenObj) => string;
        configFormOptions: {
            formStyle: string;
        };
        configFields: ({ table, when_trigger, mode }: any) => Promise<({
            name: string;
            label: string;
            input_type: string;
            attributes: {
                mode: string;
                table: any;
                user: string | undefined;
                workflow: boolean;
                nojoins: boolean;
                secondColHoriz?: undefined;
            };
            class: string;
            validator(s: any): any;
            sublabel?: undefined;
            help?: undefined;
            showIf?: undefined;
            options?: undefined;
        } | {
            input_type: string;
            label: string;
            sublabel: string;
            help: {
                topic: string;
            };
            showIf: {
                run_where: string;
            };
            attributes: {
                secondColHoriz: boolean;
                mode?: undefined;
                table?: undefined;
                user?: undefined;
                workflow?: undefined;
                nojoins?: undefined;
            };
            name?: undefined;
            class?: undefined;
            validator?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
            attributes?: undefined;
            class?: undefined;
            validator?: undefined;
            sublabel?: undefined;
            help?: undefined;
            showIf?: undefined;
        })[]>;
        /**
         * @type {base-plugin/actions~run_code}
         * @see base-plugin/actions~run_code
         **/
        run: ({ row, table, channel, configuration, user, ...rest }: {
            row?: Row;
            table?: Table;
            channel?: string;
            configuration: {
                code: string;
                run_where: string;
            };
            user?: User | AbstractUser;
            [key: string]: any;
        }) => Promise<any>;
        namespace: string;
    };
    run_js_code_in_field: {
        /**
         * @param {object} opts
         * @param {object} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configuration_summary: (cfg?: GenObj) => string;
        configFields: ({ table, mode }: {
            table: Table;
            mode: string;
        }) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required: boolean;
            input_type?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
            sublabel?: undefined;
            type?: undefined;
            required?: undefined;
        })[] | ({
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
            input_type?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
            sublabel?: undefined;
            type?: undefined;
            required?: undefined;
            attributes?: undefined;
        })[]>;
        requireRow: boolean;
        /**
         * @type {base-plugin/actions~run_code}
         * @see base-plugin/actions~run_code
         **/
        run: ({ table, configuration: { code_field, run_where }, row, mode, ...rest }: {
            table: Table;
            configuration: {
                code_field: string;
                run_where?: string;
            };
            row: Row;
            mode?: string;
            [key: string]: any;
        }) => Promise<any>;
        namespace: string;
    };
    duplicate_row_prefill_edit: {
        configFields: ({ table }: any) => Promise<({
            label: string;
            name: string;
            default: boolean;
            type: string;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
        })[]>;
        disableInWorkflow: boolean;
        requireRow: boolean;
        run: ({ row, table, configuration: { viewname, ...flds }, user, }: {
            row: Row;
            table: Table;
            configuration: {
                viewname: string;
                [key: string]: any;
            };
            user?: User | AbstractUser;
        }) => Promise<{
            goto: string;
        }>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    set_user_language: {
        description: string;
        configFields: ({ table }: any) => Promise<{
            name: string;
            type: string;
            required: boolean;
            attributes: {
                options: {
                    label: string;
                    name: string;
                }[];
            };
        }[]>;
        run: ({ configuration: { language }, user, req, res, }: {
            configuration: {
                language: string;
            };
            user?: User | AbstractUser;
            req: Req;
            res?: Res;
        }) => Promise<{
            reload_page: boolean;
        }>;
        namespace: string;
    };
    /**
     * @namespace
     * @category saltcorn-data
     * @subcategory actions
     */
    sync_table_from_external: {
        /**
         * @param {object} opts
         * @param {*} opts.table
         * @returns {Promise<object[]>}
         */
        description: string;
        configFields: ({ table }: any) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            attributes?: undefined;
            type?: undefined;
            required?: undefined;
            default?: undefined;
            fieldview?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                singleline: boolean;
                expression_type: string;
                calcOptions?: undefined;
            };
            options?: undefined;
            type?: undefined;
            required?: undefined;
            default?: undefined;
            fieldview?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            required: boolean;
            attributes: {
                calcOptions: (string | Record<string, string[]>)[];
                mode?: undefined;
                singleline?: undefined;
                expression_type?: undefined;
            };
            input_type?: undefined;
            options?: undefined;
            default?: undefined;
            fieldview?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            default: boolean;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
            required?: undefined;
            fieldview?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            fieldview: string;
            showIf: {
                match_field_names: boolean;
            };
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
            required?: undefined;
            default?: undefined;
        })[]>;
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @param {...*} opts.rest
         * @returns {Promise<object|boolean>}
         */
        run: ({ configuration: { row_expr, table_src, table_dest, pk_field, delete_rows, match_field_names, where, }, user, ...rest }: {
            configuration: {
                row_expr?: string;
                table_src: string;
                table_dest: string;
                pk_field?: string;
                delete_rows?: boolean;
                match_field_names?: boolean;
                where?: string;
            };
            user?: User | AbstractUser;
            [key: string]: any;
        }) => Promise<{
            error: string;
        } | undefined>;
        namespace: string;
    };
    reload_embedded_view: {
        description: string;
        configFields: ({ table }: {
            table: Table;
        }) => Promise<({
            name: string;
            label: string;
            class: string;
            type: string;
            required: boolean;
            attributes: {
                options: any[];
            };
            input_type?: undefined;
            sublabel?: undefined;
            help?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            attributes: {
                table?: string | undefined;
                mode: string;
                singleline: boolean;
                expression_type: string;
                options?: undefined;
            };
            sublabel: string;
            help: {
                topic: string;
                context: {
                    srcTable: string;
                } | {
                    srcTable?: undefined;
                };
                dynContext: string[];
            };
            class?: undefined;
            type?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            class?: undefined;
            required?: undefined;
            attributes?: undefined;
            input_type?: undefined;
            help?: undefined;
        })[]>;
        run: ({ row, user, configuration: { view, new_state_fml, interval }, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                view: string;
                new_state_fml?: string;
                interval?: number;
            };
        }) => Promise<{
            eval_js: string;
        }>;
        namespace: string;
    };
    progress_bar: {
        description: string;
        configFields: ({
            name: string;
            label: string;
            sublabel: string;
            type: string;
            class?: undefined;
            required?: undefined;
            showIf?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            class: string;
            required: boolean;
            sublabel: string;
            showIf: {
                blocking: boolean;
                close?: undefined;
            };
        } | {
            name: string;
            label: string;
            type: string;
            sublabel: string;
            showIf: {
                blocking: boolean;
                close: boolean;
            };
            class?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                blocking: boolean;
                close: boolean;
            };
            sublabel?: undefined;
            class?: undefined;
            required?: undefined;
        } | {
            name: string;
            label: string;
            type: string;
            showIf: {
                close: boolean;
                blocking?: undefined;
            };
            sublabel: string;
            class?: undefined;
            required?: undefined;
        })[];
        run: ({ row, user, configuration: { blocking, id, close, title, message, percent, maxHeight, popupWidth, }, req, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                blocking?: boolean;
                id?: string;
                close?: boolean;
                title?: string;
                message?: string;
                percent?: string;
                maxHeight?: string;
                popupWidth?: string;
            };
            req?: Req;
        }) => Promise<{
            page_load_tag: any;
            progress_bar_update: {
                blocking: boolean | undefined;
                id: string;
                close: boolean | undefined;
                message: string;
                title: string;
                percent: number;
                maxHeight: string | undefined;
                popupWidth: string | undefined;
            };
        }>;
        namespace: string;
    };
    sleep: {
        description: string;
        configFields: ({
            name: string;
            label: string;
            type: string;
            required: boolean;
            input_type?: undefined;
            options?: undefined;
        } | {
            name: string;
            label: string;
            input_type: string;
            options: string[];
            type?: undefined;
            required?: undefined;
        })[];
        run: ({ configuration: { seconds, sleep_where }, }: {
            configuration: {
                seconds?: number;
                sleep_where?: string;
            };
        }) => Promise<{
            eval_js: string;
        } | undefined>;
        namespace: string;
    };
    refresh_user_session: {
        description: string;
        run: ({ user, req }: {
            user?: User;
            req: Req;
        }) => Promise<void>;
        namespace: string;
    };
    notify_user: {
        description: string;
        configFields: ({ table }: {
            table: Table;
        }) => ({
            name: string;
            label: string;
            type: string;
            sublabel: string;
            required?: undefined;
        } | {
            name: string;
            label: string;
            required: boolean;
            type: string;
            sublabel: string;
        })[];
        /**
         * @param {object} opts
         * @param {object} opts.row
         * @param {object} opts.configuration
         * @param {object} opts.user
         * @returns {Promise<void>}
         */
        run: ({ row, user, configuration: { title, body, link, user_spec }, }: {
            row?: Row;
            user?: User | AbstractUser;
            configuration: {
                title: string;
                body?: string;
                link?: string;
                user_spec: string | number | GenObj;
            };
        }) => Promise<void>;
        namespace: string;
    };
    convert_session_to_user: {
        description: string;
        configFields: ({ table }: any) => Promise<({
            name: string;
            label: string;
            sublabel: string;
            input_type: string;
            options: string[];
            type?: undefined;
            attributes?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            attributes: {
                calcOptions: (string | Record<string, string[]>)[];
            };
            input_type?: undefined;
            options?: undefined;
        })[]>;
        run: ({ row, configuration: { table_name, session_field, user_field }, user, }: {
            row?: Row & {
                old_session_id?: string;
            };
            configuration: {
                table_name: string;
                session_field: string;
                user_field: string;
            };
            user?: User | AbstractUser;
        }) => Promise<void>;
        namespace: string;
    };
    train_model_instance: {
        description: string;
        disableIf: () => boolean;
        configFields: () => Promise<({
            name: string;
            label: string;
            input_type: string;
            required: boolean;
            options: {
                label: string;
                value: number | undefined;
            }[];
            attributes: {
                explainers: Record<string, string>;
                mode?: undefined;
                singleline?: undefined;
                expression_type?: undefined;
            };
            type?: undefined;
            sublabel?: undefined;
            fieldview?: undefined;
            class?: undefined;
        } | {
            name: string;
            label: string;
            required: boolean;
            type: string;
            sublabel: string;
            input_type?: undefined;
            options?: undefined;
            attributes?: undefined;
            fieldview?: undefined;
            class?: undefined;
        } | {
            name: string;
            label: string;
            fieldview: string;
            sublabel: string;
            input_type: string;
            attributes: {
                mode: string;
                singleline: boolean;
                expression_type: string;
                explainers?: undefined;
            };
            required?: undefined;
            options?: undefined;
            type?: undefined;
            class?: undefined;
        } | {
            name: string;
            label: string;
            sublabel: string;
            type: string;
            fieldview: string;
            class: string;
            input_type?: undefined;
            required?: undefined;
            options?: undefined;
            attributes?: undefined;
        })[]>;
        run: ({ row, configuration: { model_id, instance_name, where, hyperparameters }, user, }: {
            row?: Row;
            configuration: {
                model_id: number;
                instance_name: string;
                where?: string;
                hyperparameters?: string;
            };
            user?: User | AbstractUser;
        }) => Promise<void>;
        namespace: string;
    };
    download_file_to_browser: {
        description: string;
        configFields: ({ table, mode }: {
            table: Table;
            mode: string;
        }) => Promise<{
            name: string;
            label: string;
            class: string;
            sublabel: string;
            type: string;
        }[] | {
            name: string;
            label: string;
            type: string;
            required: boolean;
            attributes: {
                options: string[];
            };
        }[]>;
        run: ({ row, configuration: { filepath_expr, file_field }, user, mode, }: {
            row?: Row;
            configuration: {
                filepath_expr?: string;
                file_field?: string;
            };
            user?: User | AbstractUser;
            mode?: string;
        }) => Promise<{
            download: {
                filename: string;
                mimetype: string;
                blob: string | bufferPkg.Buffer<ArrayBufferLike>;
            };
        } | undefined>;
    };
    install_progressive_web_app: {
        description: string;
        configFields: () => never[];
        run: ({ req }: {
            req: Req;
        }) => Promise<{
            eval_js: string;
            error?: undefined;
        } | {
            error: string;
            eval_js?: undefined;
        }>;
    };
};
export default _default;
//# sourceMappingURL=actions.d.ts.map