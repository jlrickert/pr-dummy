export interface User {
  id: string;
  email: string;
  preferredChannel?: "email" | "sms" | "push";
}

export interface TraceData {
  id: string;
  payload: unknown;
}

export interface ObservationInput {
  domain: string;
  pattern: string;
  description: string;
  confidence: number;
  sourceTraceIds: string[];
}
