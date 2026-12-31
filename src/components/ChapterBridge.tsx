import React, { useMemo, useRef } from "react";
import {
  m,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { BilingualText } from "../types";

const splitWords = (text: string, locale: string): string[] => {
  if (typeof Intl === "undefined" || !("Segmenter" in Intl)) return [text];
  const words: string[] = [];
  const segmenter = new Intl.Segmenter(locale, { granularity: "word" });
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    if (isWordLike || words.length === 0) words.push(segment);
    else words[words.length - 1] += segment;
  }
  return words;
};

const Word: React.FC<{
  progress: MotionValue<number>;
  range: [number, number];
  unlit: number;
  children: string;
}> = ({ progress, range, unlit, children }) => {
  const opacity = useTransform(progress, range, [unlit, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
};

interface ChapterBridgeProps {
  bridge: BilingualText;
  className?: string;
  as?: "p" | "h2";
  /** Opacity of a word before the scroll reaches it. */
  unlit?: number;
  /** Where the last word lights, as a Motion scroll offset. */
  end?: `end ${number}%`;
}

export const ChapterBridge: React.FC<ChapterBridgeProps> = ({
  bridge,
  className = "",
  as = "p",
  unlit = 0.6,
  end = "end 80%",
}) => {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", end],
  });
  const words = useMemo(
    () => ({
      th: splitWords(bridge.th, "th"),
      en: splitWords(bridge.en, "en"),
    }),
    [bridge],
  );

  return (
    <div ref={ref} className="grid">
      {(["th", "en"] as const).map((code) => {
        const isActive = code === lang;
        const Tag = isActive ? as : "p";
        return (
          <Tag
            key={code}
            lang={code}
            aria-hidden={!isActive}
            className={`col-start-1 row-start-1 ${className} ${isActive ? "" : "invisible"}`}
          >
            {/* The hidden language is split too, so both wrap the same shown or hidden. */}
            {words[code].map((word, i, all) =>
              isActive && !shouldReduceMotion ? (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[i / all.length, (i + 1) / all.length]}
                  unlit={unlit}
                >
                  {word}
                </Word>
              ) : (
                <span key={i}>{word}</span>
              ),
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export default ChapterBridge;
