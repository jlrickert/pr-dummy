import { db } from "../db/connection.js";
import type { Offer, Member } from "../models/index.js";

/**
 * Check if a member is eligible to redeem an offer.
 * Returns true if the member can redeem, false otherwise.
 */
export async function checkEligibility(
  offer: Offer,
  member: Member,
  options?: { skipExpiry?: boolean },
): Promise<boolean> {
  if (!options?.skipExpiry && offer.expiryDate < new Date()) {
    return false;
  }

  const redemptionCount = await db.query<{ count: string }>(
    "SELECT COUNT(*) FROM redemptions WHERE offer_id = $1 AND member_id = $2",
    [offer.id, member.id],
  );

  const count = parseInt(redemptionCount.rows[0]?.count ?? "0", 10);
  return count < offer.maxRedemptionsPerMember;
}
