import { getState } from "../../db/state.js";
import db from "../../db/index.js";
import * as emailModule from "../email.js";
const buildSingleMail = (notification, recipient) => {
    const state = getState();
    state.log(6, `Building single mail for notification id: '${notification.id}`);
    const email = {
        from: state?.getConfig("email_from"),
        to: recipient,
        subject: notification.title,
        text: `${notification.body}${notification.link ? `\n${notification.link}` : ""}`,
        html: `${notification.body}<br/>${notification.link
            ? `<a href="${notification.link}" style="color: #1a73e8;">${notification.link}</a>`
            : ""}`,
    };
    return email;
};
const buildCombinedMail = (notifications, recipient) => {
    const state = getState();
    state.log(6, `Building combined mail for notification ids: '${notifications.map((n) => n.id).join(", ")}'`);
    let combinedText = "";
    let combinedHtml = "";
    for (const notification of notifications) {
        const formattedDate = new Date(notification.created).toLocaleString(); // nice local format
        combinedText += `${formattedDate}\n${notification.title}\n${notification.body}\n${notification.link}\n\n`;
        combinedHtml += `
      <div style="margin-bottom: 1.5em; font-family: Arial, sans-serif;">
        <div style="font-size: 0.85em; color: #888;">${formattedDate}</div>
        <h2 style="margin: 0.2em 0;">${notification.title}</h2>
        <div>${notification.body}</div>
        ${notification.link
            ? `<div style="margin-top: 0.5em;">
          <a href="${notification.link}" style="color: #1a73e8;">${notification.link}</a>
        </div>`
            : ""}
      </div>
    `;
    }
    return {
        from: state?.getConfig("email_from"),
        to: recipient,
        subject: "You have new notifications",
        text: combinedText,
        html: combinedHtml,
    };
};
/**
 * Mail Queue class
 */
export class MailQueue {
    /**
     *
     * @param notification Notification
     */
    static async handleNotification(notification, user) {
        await db.openOrUseTransaction(async () => {
            const minDelay = getState().getConfig("mail_throttle_per_user", 30) * 1000;
            if (!minDelay || minDelay <= 0) {
                // send immediately
                await MailQueue.send(buildSingleMail(notification, user.email));
                await MailQueue.setSendStatus([notification.id], "sent");
            }
            else {
                const rows = await MailQueue.loadNotifications(notification.user_id);
                if (rows.find((n) => n.send_status === "pending")) {
                    // sending was scheduled, set to pending
                    await MailQueue.setSendStatus([notification.id], "pending");
                }
                else {
                    // check if delay has passed or schedule the next send
                    const passedDelay = MailQueue.getPassedDelay(rows);
                    if (passedDelay >= minDelay) {
                        // intervall passed - send now
                        await MailQueue.send(buildSingleMail(notification, user.email));
                        await MailQueue.setSendStatus([notification.id], "sent");
                    }
                    else {
                        // schedule
                        await MailQueue.setSendStatus([notification.id], "pending");
                        MailQueue.scheduleSend(minDelay - passedDelay, user);
                    }
                }
            }
        });
    }
    /**
     * calc time since last sent
     * @param notifications
     * @returns
     */
    static getPassedDelay(notifications) {
        let lastSendTimestamp = null;
        for (const row of notifications) {
            if (row.send_status === "sent" &&
                row.created &&
                (!lastSendTimestamp || row.created > lastSendTimestamp)) {
                lastSendTimestamp = row.created;
            }
        }
        return lastSendTimestamp
            ? new Date().valueOf() - lastSendTimestamp.valueOf()
            : Infinity;
    }
    static async emptyQueue(user) {
        return await db.whenTransactionisFree(async () => {
            const rows = await MailQueue.loadNotifications(user.id, "pending");
            if (rows.length > 0) {
                await MailQueue.send(rows.length === 1
                    ? buildSingleMail(rows[0], user.email)
                    : buildCombinedMail(rows, user.email));
                await MailQueue.setSendStatus(rows.map((r) => r.id), "sent");
            }
            else {
                console.log("No pending notifications for user", user.email);
            }
        });
    }
    static async loadNotifications(userId, sendStatus) {
        const dateLimit = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const rows = await db.select("_sc_notifications", {
            user_id: userId,
            created: {
                gt: db.stores_dates_as_text ? dateLimit.valueOf() : dateLimit,
            },
            ...(sendStatus ? { send_status: sendStatus } : {}),
        }, {
            ...(db.supports_for_update ? { forupdate: true } : {}),
            orderBy: "id",
        });
        return rows;
    }
    static scheduleSend(delay, user) {
        setTimeout(() => MailQueue.emptyQueue(user), delay);
    }
    static async setSendStatus(notificationIds, status) {
        const schema = db.getTenantSchemaPrefix();
        const now = new Date();
        const inList = notificationIds.map(() => "?").join(",");
        if (status === "sent") {
            if (db.driverName === "postgres") {
                await db.query(`UPDATE ${schema}_sc_notifications SET send_status=$1, created=$2 WHERE id = ANY($3)`, [status, now, notificationIds]);
            }
            else {
                await db.query(`UPDATE ${schema}_sc_notifications SET send_status = ?, created = ? WHERE id IN (${inList})`, [status, db.isSQLite ? now.valueOf() : now, ...notificationIds]);
            }
        }
        else {
            if (db.driverName === "postgres") {
                await db.query(`UPDATE ${schema}_sc_notifications SET send_status=$1 WHERE id = ANY($2)`, [status, notificationIds]);
            }
            else {
                await db.query(`UPDATE ${schema}_sc_notifications SET send_status = ? WHERE id IN (${inList})`, [status, ...notificationIds]);
            }
        }
    }
    static async send(email) {
        const state = getState();
        (await emailModule.getMailTransport())
            .sendMail(email)
            .catch((e) => state?.log(1, e.message));
    }
}
//# sourceMappingURL=mail_queue.js.map