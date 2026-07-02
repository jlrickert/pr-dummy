import type { TraceData, ObservationInput } from "../types.js";
import { createObservation } from "../tools/write-observation.js";

function parseTrace(traceData: TraceData): { observations: ObservationInput[] } {
  return {
    observations: [
      {
        domain: "checkout",
        pattern: `trace-${traceData.id}`,
        description: "Synthetic observation from trace data.",
        sourceTraceIds: [traceData.id],
      },
    ],
  };
}

export async function extractObservations(traceData: TraceData): Promise<void> {
  const parsed = parseTrace(traceData);

  // Parse and store observations
  for (const obs of parsed.observations) {
    await createObservation({
      domain: obs.domain,
      pattern: obs.pattern,
      description: obs.description,
      sourceTraceIds: obs.sourceTraceIds,
    });
  }
}
