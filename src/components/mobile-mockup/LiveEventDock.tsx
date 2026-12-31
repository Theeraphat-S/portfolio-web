import React from "react";
import { m } from "motion/react";
import { BEAT_COMMIT } from "../../lib/motion";
import { BLoCStreamEvent } from "../../types/stream";
import { useLanguage } from "../../context/LanguageContext";
import { ChevronRight, Terminal, Code2 } from "../icons/Icons";
import { SplitFlap } from "../SplitFlap";

/** The longest event name, `GenerateMedicalReportEvent`. */
const BOARD_WIDTH = 26;

interface LiveEventDockProps {
  latestEvent: BLoCStreamEvent | null;
  eventsCount: number;
  onOpenDrawer: (initialTab: "stream" | "code") => void;
  onPrefetchDrawer?: () => void;
  animateEntry?: boolean;
}

export const LiveEventDock: React.FC<LiveEventDockProps> = ({
  latestEvent,
  eventsCount,
  onOpenDrawer,
  onPrefetchDrawer,
  animateEntry = true,
}) => {
  const { t } = useLanguage();

  return (
    <div className="@container w-full mt-3 rounded-2xl bg-dock/95 border border-line p-3 shadow-lg backdrop-blur-md font-mono">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pb-2 border-b border-line text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-signal" />
          <span className="text-zinc-300 font-semibold whitespace-nowrap">
            BLoC DevTools
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenDrawer("stream")}
            onPointerEnter={onPrefetchDrawer}
            onFocus={onPrefetchDrawer}
            aria-label={t("เปิดดูประวัติ Event Log", "Open Live Stream Logs")}
            className="min-h-11 lg:min-h-7 pointer-coarse:min-h-11 px-2.5 lg:px-2 rounded-md whitespace-nowrap bg-white/[0.04] hover:bg-signal/10 text-zinc-300 hover:text-signal border border-line hover:border-signal/30 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span>Logs ({eventsCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer("code")}
            onPointerEnter={onPrefetchDrawer}
            onFocus={onPrefetchDrawer}
            aria-label={t("ดูโค้ด Dart ตัวอย่าง", "View Dart code sample")}
            className="min-h-11 lg:min-h-7 pointer-coarse:min-h-11 px-2.5 lg:px-2 rounded-md whitespace-nowrap bg-primary/10 hover:bg-signal/10 text-primary hover:text-signal border border-primary/30 hover:border-signal/30 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Dart code</span>
          </button>
        </div>
      </div>

      <div className="pt-2">
        {latestEvent ? (
          <button
            type="button"
            onClick={() => onOpenDrawer("stream")}
            onPointerEnter={onPrefetchDrawer}
            onFocus={onPrefetchDrawer}
            title={latestEvent.details}
            aria-label={t(
              `เปิด Event Log: ${latestEvent.name}`,
              `Open event log: ${latestEvent.name}`,
            )}
            className="group relative block w-full cursor-pointer rounded-lg text-left text-xs"
          >
            {animateEntry && (
              <m.span
                key={latestEvent.id}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-lg border border-signal/45"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: BEAT_COMMIT.ease }}
              />
            )}
            <SplitFlap
              text={latestEvent.name.split("(")[0]}
              width={BOARD_WIDTH}
              className="flex w-full group-hover:border-edge *:flex-1"
            />
            <span className="mt-2 flex h-6 min-w-0 items-center gap-1.5">
              <span className="shrink-0 rounded border border-sky-800/40 bg-sky-950/80 px-1.5 py-0.5 font-semibold text-sky-400">
                {latestEvent.tag}
              </span>
              {latestEvent.stateName && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                  <span className="min-w-0 truncate text-primary">
                    {latestEvent.stateName}
                  </span>
                </>
              )}
            </span>
          </button>
        ) : (
          <div className="py-1 px-2 font-sans text-zinc-400 text-xs text-center">
            {t(
              "กำลังรอ Event จากการกดเล่นบนหน้าจอด้านบน...",
              "Ready. Interact with the phone screen above to stream live events.",
            )}
          </div>
        )}
      </div>
    </div>
  );
};
