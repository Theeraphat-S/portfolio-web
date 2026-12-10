import React from "react";
import { m } from "motion/react";
import { BEAT_COMMIT } from "../../lib/motion";

export type StatusBarTone = "dark" | "light";

export interface BeatSignal {
  key: number;
  direction: 1 | -1;
}

interface DeviceFrameProps {
  children: React.ReactNode;
  tone?: StatusBarTone;
  offline?: boolean;
  label: string;
  screenId?: string;
  signal?: BeatSignal | null;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  tone = "dark",
  offline = false,
  label,
  screenId,
  signal = null,
}) => {
  const ink =
    tone === "dark"
      ? "var(--color-status-ink-dark)"
      : "var(--color-status-ink-light)";

  return (
    <div className="relative w-full max-w-[318px] mx-auto">
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-[19%] h-[9%] w-[3px] rounded-r-sm bg-gradient-to-b from-device-key via-device-key-hi to-device-key"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-[32%] h-[15%] w-[3px] rounded-r-sm bg-gradient-to-b from-device-key via-device-key-hi to-device-key"
      />

      <div className="relative rounded-[46px] p-[3px] bg-[linear-gradient(145deg,var(--color-metal-hi)_0%,var(--color-metal)_22%,var(--color-metal-lo)_50%,var(--color-metal)_78%,var(--color-metal-hi)_100%)] shadow-device">
        {signal && (
          <m.span
            key={`edge-${signal.key}`}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[47px] ring-1 ring-signal/70 "
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ ...BEAT_COMMIT, times: [0, 0.3, 1] }}
          />
        )}
        <div className="relative rounded-[43px] bg-black p-[9px]">
          <div
            id={screenId}
            data-app-screen
            role="region"
            aria-label={label}
            className="relative isolate aspect-[9/19.5] w-full overflow-hidden rounded-[34px] bg-white"
            style={
              {
                "--color-white": "var(--color-true-white)",
              } as React.CSSProperties
            }
          >
            {children}

            {signal && (
              <m.span
                key={`sweep-${signal.key}`}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-30 ${
                  signal.direction === 1
                    ? "bg-[linear-gradient(to_bottom,transparent_78%,color-mix(in_oklab,var(--color-signal)_22%,transparent)_99%,var(--color-signal)_100%)]"
                    : "bg-[linear-gradient(to_top,transparent_78%,color-mix(in_oklab,var(--color-signal)_22%,transparent)_99%,var(--color-signal)_100%)]"
                }`}
                initial={{
                  y: signal.direction === 1 ? "-100%" : "100%",
                  opacity: 1,
                }}
                animate={{ y: "0%", opacity: [1, 1, 0] }}
                transition={{
                  y: BEAT_COMMIT,
                  opacity: { ...BEAT_COMMIT, times: [0, 0.75, 1] },
                }}
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-8 items-center justify-between px-6 text-xs font-medium tabular-nums"
              style={{ color: ink }}
            >
              <span className="font-sans">9:41</span>
              <span className="flex items-center gap-1">
                <SignalGlyph color="currentColor" />
                {offline ? (
                  <WifiOffGlyph color="currentColor" />
                ) : (
                  <WifiGlyph color="currentColor" />
                )}
                <BatteryGlyph color="currentColor" />
              </span>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[9px] z-30 h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-device-glass ring-1 ring-white/10"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[6px] left-1/2 z-20 h-[4px] w-[34%] -translate-x-1/2 rounded-full"
              style={{ backgroundColor: ink, opacity: 0.85 }}
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 rounded-[34px] bg-[linear-gradient(115deg,color-mix(in_oklab,var(--color-true-white)_7%,transparent)_0%,transparent_32%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const SAFE_TOP = "pt-8";
export const SAFE_BOTTOM = "pb-4";

const SignalGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path d="M12 0.5 L12 9.5 L1 9.5 Z" fill={color} />
  </svg>
);

const WifiGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path
      d="M6.5 9.6 L0.4 2.9 C2 1.4 4.1 0.5 6.5 0.5 C8.9 0.5 11 1.4 12.6 2.9 Z"
      fill={color}
    />
  </svg>
);

const WifiOffGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path
      d="M6.5 9.6 L0.4 2.9 C2 1.4 4.1 0.5 6.5 0.5 C8.9 0.5 11 1.4 12.6 2.9 Z"
      fill={color}
      opacity="0.3"
    />
    <path
      d="M1.5 0.8 L11.5 9.2"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const BatteryGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width="9" height="13" viewBox="0 0 9 13" aria-hidden="true">
    <rect x="2.75" y="0" width="3.5" height="1.6" rx="0.5" fill={color} />
    <rect
      x="0.6"
      y="1.6"
      width="7.8"
      height="10.8"
      rx="1.6"
      fill="none"
      stroke={color}
      strokeWidth="1.1"
    />
    <rect x="2" y="4" width="5" height="7" rx="0.6" fill={color} />
  </svg>
);

export default DeviceFrame;
