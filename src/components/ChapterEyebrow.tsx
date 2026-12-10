import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { chapterFor, chapterNumber } from "../data";

interface ChapterEyebrowProps {
  id: string;
  className?: string;
}

export const ChapterEyebrow: React.FC<ChapterEyebrowProps> = ({
  id,
  className = "",
}) => {
  const { t } = useLanguage();
  const chapter = chapterFor(id);
  return (
    <span className={`editorial-eyebrow text-primary ${className}`}>
      <span className="text-muted tabular-nums">{chapterNumber(id)}</span>
      {t(chapter.labelTh, chapter.labelEn)}
    </span>
  );
};
