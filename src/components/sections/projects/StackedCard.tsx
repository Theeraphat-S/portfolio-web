import React, { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { CHAPTER_OFFSET, scrollToElement } from "../../../lib/lenis";

const FIRST_TOP = 16;
/** Strip of each earlier card left showing above the one that covers it. */
const PEEK = 12;
const SHRINK = 0.03;

interface StackedCardProps {
  id: string;
  order: number;
  total: number;
  label: string;
  /** The scroll distance the card holds for, which its story steps read. */
  runwayRef: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}

/** A screen-high card that holds while its story plays, then lets the next one slide over it. */
export const StackedCard: React.FC<StackedCardProps> = ({
  id,
  order,
  total,
  label,
  runwayRef,
  children,
}) => {
  const runway = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runway,
    offset: ["end end", "end start"],
  });
  const behind = total - 1 - order;
  const scale = useTransform(
    scrollYProgress,
    (covered) => 1 - covered * behind * SHRINK,
  );
  const veil = useTransform(scrollYProgress, (covered) =>
    behind ? covered * 0.6 : 0,
  );
  const top = FIRST_TOP + order * PEEK;

  return (
    <>
      {/* A stuck card reports its stuck position, so links land on this marker instead. */}
      <div className="relative">
        <span
          id={id}
          className="absolute"
          style={{ top: CHAPTER_OFFSET - top }}
        />
      </div>
      <article
        aria-label={label}
        className="sticky"
        style={{ top, height: `calc(100vh - ${2 * (FIRST_TOP + PEEK)}px)` }}
        onFocus={() => {
          // Tabbing back into a covered card would leave the focus hidden behind the next one.
          if (behind && scrollYProgress.get() > 0.1) {
            scrollToElement(id, CHAPTER_OFFSET);
          }
        }}
      >
        <m.div
          style={{ scale }}
          className="relative h-full origin-top will-change-transform overflow-hidden rounded-2xl border border-line bg-deck p-8 short:p-6 xl:px-12"
        >
          {children}
          <m.span
            aria-hidden="true"
            style={{ opacity: veil }}
            className="pointer-events-none absolute inset-0 z-20 bg-void"
          />
        </m.div>
      </article>
      <div
        ref={(el) => {
          runway.current = el;
          runwayRef.current = el;
        }}
        aria-hidden="true"
        className="h-[140vh]"
      />
    </>
  );
};

export default StackedCard;
