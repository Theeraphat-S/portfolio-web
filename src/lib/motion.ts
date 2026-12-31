export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.16,
  base: 0.25,
  slow: 0.5,
} as const;

export const TRANSITION_BASE = {
  duration: DURATION.base,
  ease: EASE_OUT_EXPO,
};

export const EXIT_FADE = {
  opacity: 0,
  transition: { duration: DURATION.fast, ease: EASE_OUT_EXPO },
};

export const IN_VIEW = { once: true, margin: "-60px" } as const;

export const FADE_UP = {
  hidden: { opacity: 0.2, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT_EXPO },
  },
};

/** A heading that comes up from under the edge of a clipped box. */
export const RISE = {
  hidden: { y: "110%" },
  visible: {
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT_EXPO },
  },
};

export const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const BEAT_COMMIT = {
  duration: 0.52,
  ease: EASE_OUT_EXPO,
} as const;
