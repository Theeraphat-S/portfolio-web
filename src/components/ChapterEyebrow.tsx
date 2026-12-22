import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { chapterFor, chapterNumber } from "../data";
import { PlanetGlyph } from "./PlanetGlyph";

interface ChapterEyebrowProps {
  id: string;
  className?: string;
}

export const ChapterEyebrow: React.FC<ChapterEyebrowProps> = ({
  id,
  className = "",
}) => {
  const { t } = useLanguage();
  const { labelTh, labelEn, world } = chapterFor(id);
  return (
    <span className={`editorial-eyebrow text-primary ${className}`}>
      <span className="text-muted tabular-nums">{chapterNumber(id)}</span>
      {t(labelTh, labelEn)}
      <PlanetGlyph body={world.body} className="ml-3" />
      <span className="ml-0.5 text-zinc-400">
        {t(world.nameTh, world.nameEn)}
        <span className="hidden sm:inline">
          {t(` ห่างดวงอาทิตย์ ${world.au} AU`, `, ${world.au} AU from the Sun`)}
        </span>
      </span>
    </span>
  );
};
