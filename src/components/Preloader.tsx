import React, { useEffect, useRef, useState } from "react";
import { animate, m } from "motion/react";
import { EASE_OUT_EXPO } from "../lib/motion";
import { PRELOADER_SEEN_KEY } from "../lib/intro";

/** Seconds. Writing, a short hold, then the horizon lifts (ADR 0009). */
const DRAW_S = 0.9;
const HOLD_S = 0.15;
const LIFT_S = 0.6;

/** "hello", hand-drawn for this site as one continuous stroke, so a single
 * pen point can write the whole word. viewBox 0 0 300 150. */
const HELLO_PATH =
  "M8 118C30 104 60 66 64 38C67 18 50 12 46 30C42 52 40 92 38 120C42 98 54 82 66 82C80 82 80 98 78 108C76 120 84 124 94 118C108 112 124 102 122 90C120 80 106 80 102 92C98 106 104 122 120 120C134 118 144 104 152 86C160 66 166 46 164 32C162 18 148 20 148 40C148 62 146 96 150 110C154 124 166 122 176 106C184 90 192 66 192 40C192 22 176 22 176 42C176 64 174 96 178 110C182 124 196 122 206 108C212 96 220 84 234 84C248 84 252 100 246 112C240 124 222 124 220 110C218 96 228 84 240 86C252 88 262 90 276 82C284 77 290 72 294 66";

/** A fixed sky, so every visit sees the same stars: [x%, y%, size px, alpha]. */
const STARS: [number, number, number, number][] = (() => {
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 46 }, () => [
    next() * 100,
    next() * 100,
    next() < 0.85 ? 1 : 2,
    0.25 + next() * 0.5,
  ]);
})();

export interface PreloaderProps {
  /** Fires as the horizon starts to lift, so the page can enter under it. */
  onLift: () => void;
}

/**
 * Space-themed opening: a satellite point writes "hello" across a still
 * starfield, then the sky lifts away on a curved horizon, the same limb the
 * Orbital Backdrop draws. Any click, key or scroll skips straight to the lift.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onLift }) => {
  const [phase, setPhase] = useState<"draw" | "lift" | "done">("draw");
  const pathRef = useRef<SVGPathElement>(null);
  const penRef = useRef<SVGCircleElement>(null);

  // Writing: one clock drives the stroke and the pen point together.
  useEffect(() => {
    const path = pathRef.current;
    const pen = penRef.current;
    if (!path || !pen) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    const controls = animate(0, 1, {
      duration: DRAW_S,
      ease: [0.45, 0, 0.55, 1],
      onUpdate: (p) => {
        path.style.strokeDashoffset = `${length * (1 - p)}`;
        const point = path.getPointAtLength(length * p);
        pen.setAttribute("cx", `${point.x}`);
        pen.setAttribute("cy", `${point.y}`);
      },
    });
    const timer = window.setTimeout(
      () => setPhase((now) => (now === "draw" ? "lift" : now)),
      (DRAW_S + HOLD_S) * 1000,
    );
    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, []);

  // Any sign of intent skips to the lift: a click, a key, or a scroll,
  // which then carries on scrolling the page as the sky lifts away.
  useEffect(() => {
    if (phase !== "draw") return;
    const skip = () => setPhase("lift");
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((type) =>
      window.addEventListener(type, skip, { passive: true }),
    );
    return () =>
      events.forEach((type) => window.removeEventListener(type, skip));
  }, [phase]);

  useEffect(() => {
    if (phase !== "lift") return;
    try {
      sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
    } catch {
      // Storage blocked: nothing to remember.
    }
    onLift();
  }, [phase, onLift]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none"
    >
      {/* The sky: its bottom edge is a shallow ellipse, tall enough that the
          arc never lifts off the viewport's lower corners before the lift. */}
      <m.div
        className="absolute -left-1/4 top-0 h-[106vh] w-[150%] bg-void border-b border-signal/50 rounded-b-[50%_14vh]"
        style={{ pointerEvents: phase === "draw" ? "auto" : "none" }}
        initial={{ y: 0 }}
        animate={{ y: phase === "lift" ? "-112vh" : 0 }}
        transition={{ duration: LIFT_S, ease: EASE_OUT_EXPO }}
        onAnimationComplete={() => {
          if (phase === "lift") setPhase("done");
        }}
      >
        {STARS.map(([x, y, size, alpha], i) => (
          <span
            key={i}
            className="absolute rounded-full bg-ink"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              opacity: alpha,
            }}
          />
        ))}

        <div className="absolute inset-x-0 top-0 h-screen grid place-items-center px-8">
          <svg
            viewBox="0 0 300 150"
            className="w-[min(78vw,520px)] h-auto overflow-visible"
            fill="none"
          >
            <path
              ref={pathRef}
              d={HELLO_PATH}
              className="stroke-ink"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* The satellite pen: cyan because it moves; it goes out with
                the hold, before the sky lifts. */}
            <m.circle
              ref={penRef}
              cx={8}
              cy={118}
              r={2.6}
              className="fill-signal"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === "draw" ? [1, 1, 0] : 0 }}
              transition={{
                duration: DRAW_S + HOLD_S,
                times: [0, DRAW_S / (DRAW_S + HOLD_S), 1],
              }}
            />
          </svg>
        </div>
      </m.div>
    </div>
  );
};

export default Preloader;
