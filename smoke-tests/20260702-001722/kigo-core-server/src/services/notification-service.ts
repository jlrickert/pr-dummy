import { logger } from "../logger.js";
import { config } from "../config.js";
import type { User } from "../types.js";

interface NotificationPayload {
  userId: string;
  title: string;
  body: string;
  channel: "email" | "sms" | "push";
}

/**
 * Sends notifications to a list of users when a campaign launches.
 * Called from the campaign scheduler cron job.
 */
export async function notifyCampaignLaunch(
  campaignId: string,
  campaignName: string,
  users: User[],
): Promise<void> {
  logger.info({ campaignId, userCount: users.length }, "Sending campaign launch notifications");

  for (const user of users) {
    const response = await fetch(`${config.notificationServiceUrl}/api/v1/send`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${config.notificationApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.id,
        title: `New Campaign: ${campaignName}`,
        body: `Check out the new ${campaignName} campaign with exclusive offers!`,
        channel: user.preferredChannel ?? "push",
      } satisfies NotificationPayload),
    });

    logger.info({ userId: user.id, status: response.status }, "Notification sent");
  }
}

export async function sendNotification(payload: NotificationPayload): Promise<void> {
  logger.info({ channel: payload.channel }, "Sending notification");
}
