import React from "react";
import type { ChapterWorld } from "../types";

interface PlanetGlyphProps {
  body: ChapterWorld["body"];
  className?: string;
}

export const PlanetGlyph: React.FC<PlanetGlyphProps> = ({
  body,
  className = "",
}) => (
  <span
    aria-hidden="true"
    className={`planet-glyph ${body === "saturn" ? "has-ring" : ""} ${className}`}
    style={{ "--planet": `var(--planet-${body})` } as React.CSSProperties}
  />
);
