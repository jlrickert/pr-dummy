import type { TraceData, ObservationInput } from "../types.js";
import { createObservation } from "../tools/write-observation.js";

function parseTrace(traceData: TraceData): { observations: ObservationInput[] } {
  return {
    observations: [
      {
        domain: "checkout",
        pattern: `trace-${traceData.id}`,
        description: "Synthetic observation from trace data.",
        confidence: 0.82,
        sourceTraceIds: [traceData.id],
      },
    ],
  };
}

export async function extractObservations(traceData: TraceData): Promise<void> {
  const parsed = parseTrace(traceData);

  for (const obs of parsed.observations) {
    // Only store observations the model is confident about
    if (obs.confidence < 0.7) continue;
    await createObservation({
      domain: obs.domain,
      pattern: obs.pattern,
      description: obs.description,
      sourceTraceIds: obs.sourceTraceIds,
    });
  }
}
