import type { MotionValue } from "motion/react";

export type Language = "th" | "en";

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (thText: string, enText: string) => string;
}

export interface StoryScrollContextType {
  activeIndex: number;
  position: MotionValue<number>;
}
