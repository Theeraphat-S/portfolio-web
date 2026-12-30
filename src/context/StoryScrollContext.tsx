import React, { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { StoryScrollContext } from "./StoryScrollContextInstance";
import { STORY_CHAPTERS } from "../data/chapters";
import { CHAPTER_OFFSET, scrollToElement } from "../lib/lenis";

const READING_LINE = 0.4;

const hashTarget = (): HTMLElement | null => {
  try {
    return document.getElementById(
      decodeURIComponent(window.location.hash.slice(1)),
    );
  } catch {
    // A link cut off in the middle of a %-code cannot be decoded.
    return null;
  }
};

export const StoryScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { scrollY } = useScroll();
  const position = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const stopsRef = useRef<number[]>([]);
  const hashReadyRef = useRef(false);

  const update = useCallback(
    (y: number) => {
      const stops = stopsRef.current;
      const last = stops.length - 2;
      if (last < 0) return;
      let index = 0;
      while (index < last && y >= stops[index + 1]) index++;
      const span = stops[index + 1] - stops[index];
      const progress =
        span > 0 ? Math.min(1, Math.max(0, (y - stops[index]) / span)) : 1;
      position.set(index + progress);
      setActiveIndex(index);
    },
    [position],
  );

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    const measure = () => {
      const lead = window.innerHeight * READING_LINE;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const starts = STORY_CHAPTERS.map(({ id }) => {
        const el = document.getElementById(id);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
        return Math.min(Math.max(top - lead, 0), end);
      });
      stopsRef.current = [...starts, end];
      update(window.scrollY);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [update]);

  useEffect(() => {
    const target = hashTarget();
    if (!target) {
      hashReadyRef.current = true;
      return;
    }
    let cancelled = false;
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) =>
            window.addEventListener("load", resolve, { once: true }),
          );
    Promise.all([loaded, document.fonts.ready]).then(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        scrollToElement(target, CHAPTER_OFFSET, { immediate: true });
        hashReadyRef.current = true;
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hashReadyRef.current) return;
    const hash = activeIndex === 0 ? "" : `#${STORY_CHAPTERS[activeIndex].id}`;
    if (window.location.hash === hash) return;
    const { pathname, search } = window.location;
    window.history.replaceState(
      window.history.state,
      "",
      pathname + search + hash,
    );
  }, [activeIndex]);

  return (
    <StoryScrollContext.Provider value={{ activeIndex, position }}>
      {children}
    </StoryScrollContext.Provider>
  );
};
