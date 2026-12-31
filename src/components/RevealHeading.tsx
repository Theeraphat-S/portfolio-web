import React from "react";
import { m } from "motion/react";
import { chapterFor } from "../data";
import { IN_VIEW, RISE } from "../lib/motion";
import { BilingualStack } from "./BilingualStack";

/** A chapter heading that rises from behind its rule, like a planet over the horizon. */
export const RevealHeading: React.FC<{ id: string }> = ({ id }) => {
  const { headline } = chapterFor(id);
  return (
    // The box watches the scroll: the heading itself starts clipped, so it is never "in view".
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW}
      className="mb-6 overflow-clip border-b border-line pb-5"
    >
      <m.div variants={RISE}>
        <BilingualStack
          as="h2"
          className="max-w-4xl text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight"
          th={headline?.th}
          en={headline?.en}
        />
      </m.div>
    </m.div>
  );
};

export default RevealHeading;
