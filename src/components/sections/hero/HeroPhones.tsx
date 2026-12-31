import React from "react";
import Atropos from "atropos/react";
import { m, useReducedMotion } from "motion/react";
import { FADE_UP } from "../../../lib/motion";
import { BEATS_BY_PROJECT, portfolioData } from "../../../data";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { SplitFlap } from "../../SplitFlap";
import { DeviceFrame } from "../../mobile-mockup/DeviceFrame";
import { NcdsScreen } from "../../mobile-mockup/NcdsScreen";
import { PintoScreen } from "../../mobile-mockup/PintoScreen";
import { PosScreen } from "../../mobile-mockup/PosScreen";

/** The step each phone holds: the risk score, the chat streak and the offline queue. */
const BEAT = 1;
const SLOTS = ["front", "right", "left"] as const;

const { projects } = portfolioData;
const stateNames = projects.map(
  ({ id }) => BEATS_BY_PROJECT[id][BEAT].streamState,
);
const BOARD_WIDTH = Math.max(...stateNames.map((name) => name.length));

const SCREENS: Record<string, React.ReactNode> = {
  "ncds-screening": <NcdsScreen activeBeat={BEAT} />,
  "pinto-app": <PintoScreen activeState="streak" />,
  "pos-system": <PosScreen activeBeat={BEAT} />,
};

interface HeroPhonesProps {
  /** Index of the project whose phone faces the reader. */
  front: number;
  onSelect: (index: number) => void;
  onOpen: (projectId: string) => void;
}

/** A pointer-only preview: the project list beside it has the same links for everyone else. */
export const HeroPhones: React.FC<HeroPhonesProps> = ({
  front,
  onSelect,
  onOpen,
}) => {
  const hasMouse = useMediaQuery("(hover: hover) and (pointer: fine)");
  const shouldReduceMotion = useReducedMotion();

  const layers = (
    <>
      {projects.map((project, i) => {
        const slot =
          SLOTS[(i - front + projects.length) % projects.length] ?? "left";
        const isFront = slot === "front";
        return (
          <div key={project.id} data-slot={slot} className="hero-phone">
            <div data-atropos-offset={isFront ? 3 : -2}>
              <div inert>
                <DeviceFrame
                  label={project.shortName ?? project.titleEn}
                  offline={project.id === "pos-system"}
                >
                  {SCREENS[project.id]}
                </DeviceFrame>
              </div>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => (isFront ? onOpen(project.id) : onSelect(i))}
                className="hero-phone-veil"
              />
            </div>
          </div>
        );
      })}
      <div data-atropos-offset={9} className="hero-board">
        <SplitFlap text={stateNames[front]} width={BOARD_WIDTH} />
      </div>
    </>
  );

  return (
    <m.div variants={FADE_UP} aria-hidden="true" className="hero-phones">
      {hasMouse && !shouldReduceMotion ? (
        <Atropos
          className="h-full"
          innerClassName="overflow-visible"
          rotateXMax={6}
          rotateYMax={10}
          rotateTouch={false}
          activeOffset={24}
          highlight={false}
          shadow={false}
        >
          {layers}
        </Atropos>
      ) : (
        <div className="h-full transform-3d">{layers}</div>
      )}
    </m.div>
  );
};

export default HeroPhones;
