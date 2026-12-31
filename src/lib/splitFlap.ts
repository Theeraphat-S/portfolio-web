const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** Letters every cell runs through before the first one settles. */
const SPIN = 4;

export const flapSteps = (width: number): number =>
  SPIN + Math.ceil((width - 1) / 2);

/** One frame of a departure board: cells settle from the left, the rest still turn. */
export const flapFrame = (text: string, width: number, step: number): string =>
  Array.from({ length: width }, (_, i) =>
    step >= SPIN + i / 2
      ? (text[i] ?? " ")
      : GLYPHS[(i * 7 + step * 5) % GLYPHS.length],
  ).join("");
