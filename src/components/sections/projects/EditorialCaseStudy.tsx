import React, {
  Suspense,
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { m, useReducedMotion } from "motion/react";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { scrollToElement } from "../../../lib/lenis";
import { getMetricValue } from "../../../lib/utils";
import { simTimestamp } from "../../../lib/streamUtils";
import { useLanguage } from "../../../context/LanguageContext";
import { ProjectItem, StoryBeat } from "../../../types";
import { BEATS_BY_PROJECT } from "../../../data";
import { PintoScreen, PintoState } from "../../mobile-mockup/PintoScreen";
import { NcdsScreen } from "../../mobile-mockup/NcdsScreen";
import { PosScreen } from "../../mobile-mockup/PosScreen";
import { LiveEventDock } from "../../mobile-mockup/LiveEventDock";
import { BeatSignal, DeviceFrame } from "../../mobile-mockup/DeviceFrame";
import { BLoCStreamEvent } from "../../../types/stream";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import { useBeatScrub } from "../../../hooks/useBeatScrub";
import { BilingualStack } from "../../BilingualStack";
import { ChunkBoundary } from "../../ChunkBoundary";
import { StackedCard } from "./StackedCard";
import { StoreLinks } from "./StoreLinks";
import { createChunk } from "../../../lib/lazyChunk";

const drawerChunk = createChunk(
  () => import("../../mobile-mockup/DevToolsDrawer"),
);

interface EditorialCaseStudyProps {
  project: ProjectItem;
  order: number;
  total: number;
  /** Screen-high cards that slide over each other. Otherwise the cards follow one another. */
  stacked: boolean;
  onSelect: (project: ProjectItem) => void;
  onPrefetch?: () => void;
}

const splitTitle = (raw: string): [string, string] => {
  for (const sep of [" — ", " - "]) {
    if (raw.includes(sep)) {
      const [title, subtitle] = raw.split(sep);
      return [title, subtitle];
    }
  }
  return [raw, ""];
};

const TECH_KEYWORDS = [
  "WebView",
  "State Management",
  "Profile API",
  "Gamification",
  "Chat Streaks",
  "BLoC",
  "Clean Architecture",
  "REST API",
  "Idempotency",
];
const TECH_KEYWORD_REGEX = new RegExp(`(${TECH_KEYWORDS.join("|")})`, "gi");

const highlightTerms = (text: string): React.ReactNode[] =>
  text.split(TECH_KEYWORD_REGEX).map((part, pIdx) =>
    TECH_KEYWORDS.some((kw) => kw.toLowerCase() === part.toLowerCase()) ? (
      <span key={pIdx} className="text-white font-medium">
        {part}
      </span>
    ) : (
      part
    ),
  );

const SOURCE_BY_PROJECT: Record<string, string> = {
  "ncds-screening": "NcdsScreen",
  "pinto-app": "PintoScreen",
  "pos-system": "PosScreen",
};

const PayloadLines: React.FC<{
  payload: Record<string, unknown>;
  previous?: Record<string, unknown>;
}> = ({ payload, previous }) => {
  const entries = Object.entries(payload);
  return (
    <span className="grid grid-cols-2 gap-x-4">
      <span className="col-span-2">{"{"}</span>
      {entries.map(([key, value], i) => {
        const changed =
          previous !== undefined &&
          (!(key in previous) || previous[key] !== value);
        const tone =
          previous === undefined
            ? "text-zinc-300"
            : changed
              ? "text-primary"
              : "text-zinc-400";
        const comma = i < entries.length - 1 ? "," : "";
        return (
          <span key={key} className={tone}>
            {`${changed ? "+ " : "  "}"${key}": ${JSON.stringify(value)}${comma}`}
          </span>
        );
      })}
      <span className="col-span-2">{"}"}</span>
    </span>
  );
};

const beatEvent = (
  projectId: string,
  beat: StoryBeat,
  bIdx: number,
  timestamp: string,
): BLoCStreamEvent => ({
  id: `beat-${projectId}-${bIdx}-${timestamp}`,
  timestamp,
  projectId,
  source: SOURCE_BY_PROJECT[projectId] ?? "ScrollytellingEngine",
  type: bIdx === 0 ? "bloc_event" : bIdx === 1 ? "bloc_state" : "telemetry",
  tag: beat.streamTag,
  name: beat.streamState,
  details: beat.streamDetails,
  payload: beat.streamPayload,
});

export const EditorialCaseStudy: React.FC<EditorialCaseStudyProps> = ({
  project,
  order,
  total,
  stacked,
  onSelect,
  onPrefetch,
}) => {
  const { lang, t } = useLanguage();
  const [activeBeat, setActiveBeat] = useState<number>(0);
  const [pintoActiveTab, setPintoActiveTab] = useState<PintoState>("webview");
  const [posOnline, setPosOnline] = useState(true);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const shouldReduceMotion = useReducedMotion();

  const stageHeadRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameFit, setFrameFit] = useState({ scale: 1, height: 0 });
  // Only the phone shrinks to fit, so the text around it stays readable.
  const fitsFrame = stacked || !isDesktop;
  useEffect(() => {
    const frame = frameRef.current;
    const box = stacked
      ? frame?.closest<HTMLElement>("[data-card-body]")
      : stageHeadRef.current;
    if (!fitsFrame || !frame || !box) return;
    let width = window.innerWidth;
    const measure = () => {
      const height = frame.offsetHeight;
      const taken =
        height + parseFloat(getComputedStyle(frame).marginBottom || "0");
      const available = stacked
        ? box.clientHeight - ((frame.parentElement?.offsetHeight ?? 0) - taken)
        : window.innerHeight - box.offsetHeight - 40;
      const least = stacked ? 0.5 : 0.68;
      const scale = Math.max(least, Math.min(1, available / height));
      setFrameFit({ scale, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(frame);
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measure();
    };
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [stacked, fitsFrame]);

  const beats = useMemo(() => BEATS_BY_PROJECT[project.id] || [], [project.id]);

  const [streamEvents, setStreamEvents] = useState<BLoCStreamEvent[]>(() =>
    beats[0] ? [beatEvent(project.id, beats[0], 0, "09:41:00.012")] : [],
  );
  const emittedBeatRef = useRef(0);
  const [beatSignal, setBeatSignal] = useState<BeatSignal | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerLoaded, setDrawerLoaded] = useState(false);
  const [DevToolsDrawer, setDevToolsDrawer] = useState(drawerChunk.create);
  const handleDrawerError = () => {
    setIsDrawerOpen(false);
    setDrawerLoaded(false);
    setDevToolsDrawer(drawerChunk.create);
  };
  const [drawerTab, setDrawerTab] = useState<"stream" | "code">("stream");

  const handleDispatchEvent = (event: BLoCStreamEvent) => {
    setStreamEvents((prev) => [event, ...prev.slice(0, 24)]);
  };

  const applyBeat = useCallback(
    (bIdx: number) => {
      setActiveBeat(bIdx);
      const beat = beats[bIdx];
      if (!beat) return;

      if (project.id === "pinto-app") {
        const tabs: PintoState[] = ["webview", "streak", "profile"];
        setPintoActiveTab(tabs[bIdx] || "webview");
      }

      if (bIdx === emittedBeatRef.current) return;
      const direction = bIdx > emittedBeatRef.current ? 1 : -1;
      emittedBeatRef.current = bIdx;
      setBeatSignal((prev) => ({ key: (prev?.key ?? 0) + 1, direction }));

      handleDispatchEvent(beatEvent(project.id, beat, bIdx, simTimestamp()));
    },
    [beats, project.id],
  );

  const scrubTargetRef = useRef<HTMLElement | null>(null);
  const segments = useBeatScrub({
    targetRef: scrubTargetRef,
    beatCount: beats.length,
    readingLine: stacked ? 1 : 0.6,
    enabled: !shouldReduceMotion,
    onBeat: applyBeat,
  });
  const commitSignal = shouldReduceMotion ? null : beatSignal;

  const selectBeat = (bIdx: number) => {
    const runway = scrubTargetRef.current;
    if (!stacked || !runway) {
      applyBeat(bIdx);
      return;
    }
    // The middle of the step, so the scroll does not settle on an edge.
    const step = ((bIdx + 0.5) / beats.length) * runway.offsetHeight;
    scrollToElement(runway, window.innerHeight - step);
  };

  const handleTabClick = (tab: PintoState) => {
    setPintoActiveTab(tab);
    const tabIdx = tab === "webview" ? 0 : tab === "streak" ? 1 : 2;
    setActiveBeat(tabIdx);
    emittedBeatRef.current = tabIdx;
  };

  const displayYear =
    lang === "th"
      ? project.yearTh || project.year
      : project.yearEn || project.year;

  const [titleTh, featureTh] = splitTitle(project.titleTh);
  const [titleEn, featureEn] = splitTitle(project.titleEn);
  const primaryTitle = lang === "th" ? titleTh : titleEn;

  const publicVersion = project.versions?.find((version) => version.repoUrl);

  const renderDeviceMockup = () => {
    return (
      <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[360px] flex flex-col items-center gap-3">
        <div
          ref={frameRef}
          className="w-full"
          style={
            fitsFrame
              ? {
                  transform: `scale(${frameFit.scale})`,
                  transformOrigin: "top center",
                  marginBottom: frameFit.height * (frameFit.scale - 1),
                }
              : undefined
          }
        >
          <DeviceFrame
            screenId={`screen-panel-${project.id}`}
            label={`${primaryTitle} interactive demonstration`}
            offline={project.id === "pos-system" && !posOnline}
            signal={commitSignal}
          >
            {project.id === "pinto-app" ? (
              <PintoScreen
                activeState={pintoActiveTab}
                onStateChange={handleTabClick}
                onDispatchEvent={handleDispatchEvent}
              />
            ) : project.id === "ncds-screening" ? (
              <NcdsScreen
                activeBeat={activeBeat}
                onDispatchEvent={handleDispatchEvent}
              />
            ) : (
              <PosScreen
                activeBeat={activeBeat}
                onDispatchEvent={handleDispatchEvent}
                onOnlineChange={setPosOnline}
              />
            )}
          </DeviceFrame>
        </div>

        <LiveEventDock
          latestEvent={streamEvents[0] || null}
          animateEntry={!shouldReduceMotion}
          eventsCount={streamEvents.length}
          onPrefetchDrawer={drawerChunk.prefetch}
          onOpenDrawer={(tab) => {
            setDrawerTab(tab);
            setDrawerLoaded(true);
            setIsDrawerOpen(true);
          }}
        />
        <BilingualStack
          className="w-full text-center text-xs text-zinc-400"
          th="จำลองการทำงานของแอป Flutter ในเบราว์เซอร์ · ตัวเลขเป็นตัวอย่าง"
          en="In-browser simulation of the Flutter app · figures are illustrative"
        />
      </div>
    );
  };

  const renderStageText = () => {
    const beat = beats[activeBeat];
    return (
      <>
        {beat && (
          <div aria-live="polite" className="grid">
            {beats.map((b, bIdx) => (
              <div
                key={b.id}
                aria-hidden={bIdx !== activeBeat}
                className={`col-start-1 row-start-1 ${bIdx === activeBeat ? "" : "invisible"}`}
              >
                <BilingualStack
                  as={bIdx === activeBeat ? "h4" : "div"}
                  className="text-base font-semibold text-white tracking-tight"
                  th={b.titleTh}
                  en={b.titleEn}
                />
                <div className="mt-1.5">
                  <BilingualStack
                    className="text-sm text-zinc-300 font-normal leading-relaxed"
                    th={b.descriptionTh}
                    en={b.descriptionEn}
                  />
                </div>
                {stacked && (
                  <pre
                    aria-hidden="true"
                    className="mt-4 hidden whitespace-pre-wrap break-words rounded-lg border border-line bg-void px-4 py-3 font-mono text-xs leading-relaxed tall:block"
                  >
                    <PayloadLines
                      payload={b.streamPayload}
                      previous={beats[bIdx - 1]?.streamPayload}
                    />
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </>
    );
  };

  const renderStepper = () => {
    return (
      <div>
        <div
          role="group"
          aria-label={t("ขั้นตอนของโปรเจกต์", "Project stages")}
          className="grid grid-cols-3 gap-2"
        >
          {beats.map((b, bIdx) => {
            const isActive = activeBeat === bIdx;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => selectBeat(bIdx)}
                aria-current={isActive ? "step" : undefined}
                className={`relative overflow-hidden min-h-14 lg:min-h-12 short:min-h-11 rounded-lg border px-1.5 sm:px-2 py-2 text-left font-sans text-xs font-medium leading-tight transition-colors cursor-pointer ${
                  isActive
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-line text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {(lang === "th" ? b.badgeTh : b.badgeEn).replace(
                  /\s*\/\/\s*/,
                  " ",
                )}
                <m.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal/70"
                  style={{ scaleX: segments[bIdx] }}
                />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderProjectHeader = () => {
    return (
      <div className="space-y-6 short:space-y-4">
        <div className="space-y-1.5 short:space-y-1">
          <p className="flex gap-3 font-mono text-xs text-zinc-400">
            <span>{project.tag}</span>
            <span>{displayYear}</span>
          </p>
          <BilingualStack
            as="h3"
            className="text-3xl xl:text-4xl short:text-3xl font-semibold tracking-tight text-white leading-tight"
            th={titleTh}
            en={titleEn}
          />
          {(featureTh || featureEn) && (
            <BilingualStack
              className="text-base font-sans font-medium text-zinc-300"
              th={featureTh}
              en={featureEn}
            />
          )}
          <BilingualStack
            className="text-sm text-zinc-400"
            th={project.subtitleTh}
            en={project.subtitleEn}
          />
        </div>

        <BilingualStack
          className="text-sm xl:text-base short:text-sm text-zinc-300/90 font-normal leading-relaxed max-w-xl"
          th={highlightTerms(project.descriptionTh)}
          en={highlightTerms(project.descriptionEn)}
        />

        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none border-y border-line sm:py-4 short:py-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {project.metrics.map((metric, mIdx) => (
              <div
                key={mIdx}
                className="flex items-baseline justify-between gap-4 py-3 sm:block sm:px-4 sm:py-0 sm:first:pl-0 sm:last:pr-0 sm:space-y-1 min-w-0"
              >
                <BilingualStack
                  as="span"
                  className="text-xs font-mono text-zinc-400 block break-words"
                  th={metric.labelTh}
                  en={metric.labelEn}
                />
                <BilingualStack
                  as="span"
                  className="text-sm font-semibold tabular-nums text-zinc-200 block break-words text-right sm:text-left"
                  th={getMetricValue(metric, "th")}
                  en={getMetricValue(metric, "en")}
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <button
            type="button"
            onClick={() => onSelect(project)}
            onPointerEnter={onPrefetch}
            onFocus={onPrefetch}
            aria-haspopup="dialog"
            className="btn-editorial btn-editorial-outline btn-sm min-w-[170px] cursor-pointer"
          >
            {t("อ่าน case study", "View case study")}
          </button>
          {project.storeLinks && <StoreLinks links={project.storeLinks} />}
          {publicVersion?.repoUrl && (
            <StoreLinks
              links={[
                {
                  store: t(
                    `${publicVersion.nameTh}บน GitHub`,
                    `${publicVersion.nameEn} on GitHub`,
                  ),
                  url: publicVersion.repoUrl,
                },
              ]}
            />
          )}
        </div>
      </div>
    );
  };

  const drawer = drawerLoaded && (
    <ChunkBoundary onError={handleDrawerError}>
      <Suspense fallback={null}>
        <DevToolsDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          initialTab={drawerTab}
          projectId={project.id}
          events={streamEvents}
          onClearEvents={() => setStreamEvents([])}
        />
      </Suspense>
    </ChunkBoundary>
  );

  if (stacked) {
    return (
      <StackedCard
        id={`case-${project.id}`}
        order={order}
        total={total}
        label={primaryTitle}
        runwayRef={scrubTargetRef}
      >
        <div
          data-card-body
          className="grid h-full grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-10 xl:gap-16"
        >
          <div className="space-y-6 self-center short:space-y-4">
            {renderProjectHeader()}
            {renderStepper()}
            {renderStageText()}
          </div>
          <div className="self-center">{renderDeviceMockup()}</div>
        </div>
        {drawer}
      </StackedCard>
    );
  }

  return (
    <m.article
      id={`case-${project.id}`}
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW}
      variants={FADE_UP}
      className="relative rounded-2xl border border-line bg-deck/90 p-6 backdrop-blur-md sm:p-10 lg:p-12"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
        <div className="lg:col-span-7">{renderProjectHeader()}</div>
        <div
          ref={(el) => {
            scrubTargetRef.current = el;
          }}
          className="lg:col-span-5"
        >
          <div ref={stageHeadRef}>
            <div className="mb-4">{renderStageText()}</div>
            {renderStepper()}
          </div>
          <div className="mt-6 sm:mt-8 flex justify-center">
            {renderDeviceMockup()}
          </div>
        </div>
      </div>
      {drawer}
    </m.article>
  );
};

export default EditorialCaseStudy;
