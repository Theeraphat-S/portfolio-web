import { RefObject, useMemo, useRef } from "react";
import {
  MotionValue,
  motionValue,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

const HYSTERESIS_PX = 32;

interface BeatScrubOptions {
  targetRef: RefObject<HTMLElement | null>;
  beatCount: number;
  /** Height in the viewport, 0 to 1, that reads the target as it scrolls past. */
  readingLine: number;
  enabled: boolean;
  onBeat: (index: number) => void;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Splits the target's scroll into equal beats. Returns how full each beat is. */
export function useBeatScrub({
  targetRef,
  beatCount,
  readingLine,
  enabled,
  onBeat,
}: BeatScrubOptions): MotionValue<number>[] {
  const { scrollY } = useScroll();
  const segments = useMemo(
    () => Array.from({ length: beatCount }, () => motionValue(0)),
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
    segments.forEach((segment, i) => segment.set(clamp01(p * beatCount - i)));

    if (p <= 0 || p >= 1) return;
    const margin = HYSTERESIS_PX / rect.height;
    const indexAt = (shift: number) =>
      Math.min(beatCount - 1, Math.max(0, Math.floor((p - shift) * beatCount)));
    const current = committedRef.current;
    const next =
      current === null
        ? indexAt(0)
        : Math.min(Math.max(current, indexAt(margin)), indexAt(-margin));
    if (next === current) return;
    committedRef.current = next;
    onBeat(next);
  });

  return segments;
}
