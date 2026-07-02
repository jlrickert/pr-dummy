import { z } from "zod";
import { db } from "../db/connection.js";

const inputSchema = z.object({
  domain: z.string().describe("Category of the observation"),
  pattern: z.string().describe("Short identifier for the pattern"),
  description: z.string().describe("Detailed description of the pattern"),
  confidence: z.number().min(0).max(1).describe("Confidence score between 0 and 1"),
  sourceTraceIds: z.array(z.string()).describe("Honeycomb trace IDs"),
});

export type ObservationWriteInput = z.infer<typeof inputSchema>;

export async function createObservation(input: ObservationWriteInput): Promise<void> {
  inputSchema.parse(input);
  await db.query(
    "INSERT INTO observations (domain, pattern, description, source_trace_ids) VALUES ($1, $2, $3, $4)",
    [input.domain, input.pattern, input.description, input.sourceTraceIds],
  );
}
