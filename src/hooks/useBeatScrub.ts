import { RefObject, useMemo, useRef } from "react";
import {
  MotionValue,
  motionValue,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

const HYSTERESIS_PX = 32;

const DIMMED_OPACITY = 0.55;

interface BeatScrubOptions {
  targetRef: RefObject<HTMLElement | null>;
  beatCount: number;
  getBoundaries?: (rect: DOMRect) => number[];
  readingLine?: number;
  enabled: boolean;
  onBeat: (index: number) => void;
}

interface BeatScrub {
  progress: MotionValue<number>;
  segments: MotionValue<number>[];
  beatOpacity: MotionValue<number>[];
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function useBeatScrub({
  targetRef,
  beatCount,
  getBoundaries,
  readingLine = 0.5,
  enabled,
  onBeat,
}: BeatScrubOptions): BeatScrub {
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const segments = useMemo(
    () => Array.from({ length: beatCount }, () => motionValue(0)),
    [beatCount],
  );
  const beatOpacity = useMemo(
    () =>
      Array.from({ length: beatCount }, (_, i) =>
        motionValue(i === 0 ? 1 : DIMMED_OPACITY),
      ),
    [beatCount],
  );
  const committedRef = useRef<number | null>(null);

  useMotionValueEvent(scrollY, "change", () => {
    const el = targetRef.current;
    if (!enabled || !el || beatCount === 0) return;

    const rect = el.getBoundingClientRect();
    if (rect.height === 0) return;
    const p = clamp01(
      (window.innerHeight * readingLine - rect.top) / rect.height,
    );
    progress.set(p);

    const inner =
      getBoundaries?.(rect) ??
      Array.from({ length: beatCount - 1 }, (_, i) => (i + 1) / beatCount);
    const edges = [0, ...inner, 1];

    let beat = 0;
    while (beat < beatCount - 1 && p >= edges[beat + 1]) beat++;
    const span = edges[beat + 1] - edges[beat];
    const position = beat + (span > 0 ? clamp01((p - edges[beat]) / span) : 1);

    segments.forEach((segment, i) => segment.set(clamp01(position - i)));
    beatOpacity.forEach((value, i) => {
      const distance = Math.max(0, i - position, position - (i + 1));
      value.set(1 - (1 - DIMMED_OPACITY) * clamp01(distance / 0.25));
    });

    if (p <= 0 || p >= 1) return;
    const margin = HYSTERESIS_PX / rect.height;
    const indexAt = (shift: number) =>
      inner.filter((boundary) => p >= boundary + shift).length;
    const current = committedRef.current;
    const next =
      current === null
        ? indexAt(0)
        : Math.min(Math.max(current, indexAt(margin)), indexAt(-margin));
    if (next === current) return;
    committedRef.current = next;
    onBeat(next);
  });

  return { progress, segments, beatOpacity };
}
