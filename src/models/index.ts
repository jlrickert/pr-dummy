export interface Offer {
  id: string;
  expiryDate: Date;
  maxRedemptionsPerMember: number;
}

export interface Member {
  id: string;
  email: string;
  role: string;
}

export interface RedemptionHistory {
  countForOffer(offerId: string): number;
}
