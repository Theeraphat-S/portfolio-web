import React from "react";
import { useLanguage } from "../../../../context/LanguageContext";
import { getMetricValue } from "../../../../lib/utils";
import { ArchitectureLayer, ProjectItem } from "../../../../types";
import { ProjectVersions } from "../ProjectVersions";
import { StoreLinks } from "../StoreLinks";

interface ProjectModalBodyProps {
  project: ProjectItem;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <h4 className="text-sm font-semibold text-white tracking-tight">
    {children}
  </h4>
);

const LayerStack: React.FC<{ layers: ArchitectureLayer[] }> = ({ layers }) => {
  const { lang, t } = useLanguage();
  return (
    <div className="space-y-4">
      <ol
        aria-label={t(
          "ชั้นของระบบ จากหน้าจอลงไปถึงเซิร์ฟเวอร์",
          "System layers, from the screen down to the server",
        )}
      >
        {layers.map((layer, i) => (
          <li
            key={layer.nameEn}
            className="relative grid grid-cols-[1.25rem_1fr] gap-x-3 pb-4 last:pb-0"
          >
            {i < layers.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[0.625rem] top-[1.1rem] bottom-0 w-px -translate-x-1/2 bg-line"
              />
            )}
            <span
              aria-hidden="true"
              className={`mt-[0.4rem] h-2.5 w-2.5 justify-self-center rounded-full ${
                layer.mine ? "bg-primary" : "border border-zinc-500 bg-surface"
              }`}
            />
            <div className="min-w-0">
              <p
                className={`text-sm leading-relaxed ${
                  layer.mine
                    ? "font-semibold text-white"
                    : "font-medium text-zinc-400"
                }`}
              >
                {lang === "th" ? layer.nameTh : layer.nameEn}
                {layer.mine && (
                  <span className="sr-only">
                    {t(" (ส่วนที่ผมทำ)", " (I built this)")}
                  </span>
                )}
              </p>
              <p className="text-sm leading-relaxed text-zinc-400">
                {lang === "th" ? layer.noteTh : layer.noteEn}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p
        aria-hidden="true"
        className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-400"
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {t("ส่วนที่ผมทำ", "Parts I built")}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full border border-zinc-500" />
          {t("ระบบเดิมหรือหลังบ้าน", "Existing or backend")}
        </span>
      </p>
    </div>
  );
};

export const ProjectModalBody: React.FC<ProjectModalBodyProps> = ({
  project,
}) => {
  const { lang, t } = useLanguage();
  const pick = (th?: string, en?: string) => (lang === "th" ? th : en);

  const problem = pick(project.problemTh, project.problemEn);
  const outcome = pick(project.outcomeTh, project.outcomeEn);
  const reasoning = [
    {
      label: t("สิ่งที่ตัดสินใจ", "The decision"),
      text: pick(project.decisionRationaleTh, project.decisionRationaleEn),
    },
    {
      label: t("สิ่งที่ยอมแลก", "The trade-off"),
      text: pick(project.tradeOffsTh, project.tradeOffsEn),
    },
    {
      label: t("สิ่งที่ทดสอบแล้วเจอ", "What testing showed"),
      text: pick(project.evidenceTh, project.evidenceEn),
    },
  ].filter((row): row is { label: string; text: string } => Boolean(row.text));
  const highlights =
    lang === "th" ? project.highlightsTh : project.highlightsEn;

  return (
    <div className="space-y-9">
      {problem && (
        <section className="space-y-2">
          <SectionTitle>{t("โจทย์", "The problem")}</SectionTitle>
          <p className="text-base leading-relaxed text-zinc-200 max-w-prose">
            {problem}
          </p>
        </section>
      )}

      {project.versions && (
        <section className="space-y-4">
          <SectionTitle>{t("เวอร์ชันของแอป", "The versions")}</SectionTitle>
          <ProjectVersions versions={project.versions} />
        </section>
      )}

      <section className="space-y-4">
        <SectionTitle>{t("โครงสร้างของระบบ", "How it is built")}</SectionTitle>
        {project.layers?.length ? (
          <LayerStack layers={project.layers} />
        ) : (
          <p className="text-sm leading-relaxed text-zinc-300">
            {pick(project.architectureTh, project.architectureEn)}
          </p>
        )}
      </section>

      {reasoning.length > 0 && (
        <section>
          <SectionTitle>
            {t("เหตุผลเบื้องหลัง", "Why it is built this way")}
          </SectionTitle>
          <dl className="mt-3">
            {reasoning.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-t border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="text-sm text-zinc-400">{row.label}</dt>
                <dd className="text-sm leading-relaxed text-zinc-200">
                  {row.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {(outcome || project.metrics.length > 0) && (
        <section className="space-y-3">
          <SectionTitle>{t("ผลลัพธ์", "The outcome")}</SectionTitle>
          {outcome && (
            <p className="text-sm leading-relaxed text-zinc-200 max-w-prose">
              {outcome}
            </p>
          )}
          {project.storeLinks && (
            <div className="flex flex-wrap gap-x-5">
              <StoreLinks links={project.storeLinks} />
            </div>
          )}
          {project.metrics.length > 0 && (
            <dl className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none sm:divide-x sm:divide-y-0">
              {project.metrics.map((metric) => (
                <div
                  key={metric.labelEn}
                  className="flex items-baseline justify-between gap-4 py-3 sm:block sm:space-y-1 sm:px-4 sm:first:pl-0"
                >
                  <dt className="text-xs text-zinc-400">
                    {lang === "th" ? metric.labelTh : metric.labelEn}
                  </dt>
                  <dd className="text-sm font-semibold tabular-nums text-primary">
                    {getMetricValue(metric, lang)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      )}

      <section>
        <SectionTitle>{t("สิ่งที่ผมทำ", "What I built")}</SectionTitle>
        <ul className="mt-3">
          {highlights.map((item) => (
            <li
              key={item}
              className="border-t border-line py-3 text-sm leading-relaxed text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <SectionTitle>{t("เครื่องมือ", "Tools")}</SectionTitle>
        <p className="text-sm leading-relaxed text-zinc-400">
          {project.technologies.join(", ")}
        </p>
      </section>
    </div>
  );
};

export default ProjectModalBody;
