import Workflow from "../../models/workflow.js";
import { GenObj } from "@saltcorn/types/common_types";
import { Req, Res } from "@saltcorn/types/base_types";
declare const _default: {
    /** @type {string} */
    name: string;
    /** @type {string} */
    description: string;
    configuration_workflow: (req: Req) => Workflow;
    run: (table_id: number, viewname: string, { participant_field, msg_relation, msgsender_field, msgview, msgform, participant_maxread_field, msg_container_height, pin_form_bottom, layout, }: GenObj, state: GenObj, { req, res }: {
        req: Req;
        res: Res;
    }, { getRowQuery, updateQuery, optionsQuery }: GenObj) => Promise<string>;
    get_state_fields: () => {
        name: string;
        type: string;
        required: boolean;
        primary_key: boolean;
    }[];
    initial_config: () => Promise<{
        columns: never[];
        layout: {
            above: {
                type: string;
            }[];
        };
    }>;
    /** @type {boolean} */
    routes: {
        submit_msg_ajax: (table_id: number, viewname: string, { participant_field, msg_relation, msgsender_field, msgview, msgform, participant_maxread_field, }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { submitAjaxQuery }: GenObj) => Promise<any>;
        ack_read: (table_id: number, viewname: string, { participant_field, participant_maxread_field }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { ackReadQuery }: GenObj) => Promise<any>;
        fetch_older_msg: (table_id: number, viewname: string, { participant_field, msg_relation, msgsender_field, msgview, msgform, participant_maxread_field, }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }, { fetchOlderMsgQuery }: GenObj) => Promise<{
            json: {
                error: string;
                success?: undefined;
                prepend?: undefined;
                remove_fetch_older?: undefined;
                new_fetch_older_lt?: undefined;
            };
        } | {
            json: {
                success: string;
                prepend: string;
                remove_fetch_older: boolean;
                new_fetch_older_lt: number;
                error?: undefined;
            };
        }>;
        run_action: (table_id: number, viewname: string, { msgform }: GenObj, body: GenObj, { req, res }: {
            req: Req;
            res: Res;
        }) => Promise<any>;
    };
    /** @type {boolean} */
    noAutoTest: boolean;
    /**
     * @param {object} opts
     * @param {object} opts.participant_field
     * @param {string} room_id
     * @param {object} user
     * @returns {Promise<object>}
     */
    authorize_join: ({ table_id, min_role, configuration: { participant_field } }: GenObj, room_id: string, user: GenObj) => Promise<boolean>;
    virtual_triggers: (table_id: number, viewname: string, { participant_field, msg_relation, msgsender_field, msgview, msgform, participant_maxread_field, }: GenObj) => {
        when_trigger: string;
        table_id: number | undefined;
        run: (row: GenObj) => Promise<void>;
    }[];
    /** @returns {object[]} */
    getStringsForI18n(): never[];
    queries: ({ table_id, viewname, configuration: { columns, default_state }, req, }: GenObj) => {
        getRowQuery(state_id: string, part_table_name: string, part_user_field: string, part_key_to_room: string): Promise<import("@saltcorn/db-common/dbtypes").Row | null>;
        updateQuery(partRow: GenObj, part_table_name: string, max_read_id: number, part_maxread_field: string): Promise<void>;
        submitAjaxQuery(msg_relation: string, participant_field: string, body: GenObj, msgform: string, msgsender_field: string, participant_maxread_field: string): Promise<{
            json: {
                msgid: {
                    error: string;
                    errorObj?: Error;
                } | {
                    success: import("@saltcorn/db-common/dbtypes").PrimaryKeyValue;
                };
                error?: undefined;
            };
        } | {
            json: {
                error: any;
                msgid?: undefined;
            };
        }>;
        ackReadQuery(participant_field: string, participant_maxread_field: string, body: GenObj): Promise<{
            json: {
                error: string;
                success?: undefined;
            };
        } | {
            json: {
                success: string;
                error?: undefined;
            };
        }>;
        fetchOlderMsgQuery(participant_field: string, body: GenObj): Promise<boolean>;
        optionsQuery(reftable_name: string, type: string, attributes: GenObj, where: GenObj): Promise<any>;
    };
    connectedObjects: (configuration: GenObj) => Promise<import("@saltcorn/types/base_types").ConnectedObjects>;
};
export default _default;
//# sourceMappingURL=room.d.ts.map