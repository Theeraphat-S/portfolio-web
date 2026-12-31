import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { flapFrame, flapSteps } from "../lib/splitFlap";

const TICK_MS = 40;

interface SplitFlapProps {
  text: string;
  /** Cells on the board. Fixed, so a shorter name never moves the layout. */
  width: number;
  className?: string;
}

/** A departure board for state names. Decorative: say the name in real text nearby. */
export const SplitFlap: React.FC<SplitFlapProps> = ({
  text,
  width,
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const last = flapSteps(width);
  const [step, setStep] = useState(last);
  const [shownText, setShownText] = useState(text);
  if (text !== shownText) {
    setShownText(text);
    setStep(shouldReduceMotion ? last : 0);
  }

  useEffect(() => {
    if (step >= last) return;
    const id = window.setTimeout(() => setStep(step + 1), TICK_MS);
    return () => window.clearTimeout(id);
  }, [step, last]);

  return (
    <span aria-hidden="true" className={`split-flap ${className}`}>
      {[...flapFrame(text, width, step)].map((glyph, i) => (
        <span key={i}>{glyph}</span>
      ))}
    </span>
  );
};

export default SplitFlap;
