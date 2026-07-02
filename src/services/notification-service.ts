import { logger } from "../logger.js";
import { config } from "../config.js";

interface NotificationPayload {
  title: string;
  body: string;
  channel: "email" | "sms" | "push";
}

export async function sendNotification(payload: NotificationPayload): Promise<void> {
  logger.info({ channel: payload.channel }, "Sending notification");
  // existing implementation...
}
