import { BLoCStreamEvent, CreateStreamEventParams } from "../types/stream";

let eventSequence = 0;

// The device status bar reads 9:41, so the event log clock starts at
// 09:41:00.012 (the opening event) and advances with elapsed time,
// rather than showing the visitor's own time of day.
const SIM_CLOCK_START_MS = (9 * 3600 + 41 * 60) * 1000 + 12;
const loadedAt = performance.now();

export const simTimestamp = (): string => {
  const t = SIM_CLOCK_START_MS + Math.round(performance.now() - loadedAt);
  const pad = (n: number, width = 2) => String(n).padStart(width, "0");
  return `${pad(Math.floor(t / 3_600_000) % 24)}:${pad(Math.floor(t / 60_000) % 60)}:${pad(Math.floor(t / 1000) % 60)}.${pad(t % 1000, 3)}`;
};

export const createStreamEvent = (
  params: CreateStreamEventParams,
): BLoCStreamEvent => {
  eventSequence += 1;

  return {
    id: `evt-${params.projectId}-${eventSequence}`,
    timestamp: simTimestamp(),
    projectId: params.projectId,
    source: params.source,
    type: params.type,
    tag: params.tag,
    name: params.name,
    stateName: params.stateName,
    details: params.details,
    payload: params.payload,
    latencyMs: params.latencyMs ?? 0.8,
  };
};
