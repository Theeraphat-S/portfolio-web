import React from "react";
import { m } from "motion/react";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { RevealHeading } from "../../RevealHeading";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { Phone, Mail, MapPin } from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { portfolioData, bridgeFor } from "../../../data";
import { ExperienceItem } from "../../../types";
import { telHref } from "../../../lib/utils";

const ROW =
  "grid gap-x-8 gap-y-4 border-t border-line py-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]";
const REFERENCE_LINK =
  "chip btn-lift min-h-11 gap-2 px-3.5 font-mono text-xs text-zinc-300 transition hover:border-signal hover:text-signal";

export const ExperienceTimeline: React.FC = () => {
  const { t } = useLanguage();
  const { experiences, personal } = portfolioData;
  const { reference } = personal;

  return (
    <section
      id="timeline"
      className="relative py-16 sm:py-24 border-b border-line"
    >
      <div id="experience" className="absolute -top-24 pointer-events-none" />

      <RevealHeading id="timeline" />
      <ChapterBridge
        bridge={bridgeFor("timeline")}
        className="mb-10 sm:mb-12 max-w-3xl text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
      />

      {experiences.map((exp: ExperienceItem) => (
        <m.article
          key={exp.roleEn}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          variants={FADE_UP}
          className={ROW}
        >
          <div className="space-y-1.5">
            <BilingualStack
              as="span"
              className="block text-2xl font-semibold tabular-nums tracking-tight text-white"
              th={exp.yearTh ?? exp.year}
              en={exp.yearEn ?? exp.year}
            />
            <BilingualStack
              as="span"
              className="block text-sm text-zinc-400"
              th={exp.periodTh}
              en={exp.periodEn}
            />
            <div className="flex items-start gap-1.5 text-sm text-zinc-400">
              <MapPin className="mt-[0.2em] h-3.5 w-3.5 shrink-0" />
              <BilingualStack
                as="span"
                th={exp.locationTh}
                en={exp.locationEn}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-0.5">
              <BilingualStack
                as="h3"
                className="text-xl sm:text-2xl font-semibold text-white tracking-tight"
                th={exp.roleTh}
                en={exp.roleEn}
              />
              <BilingualStack
                className="text-sm font-medium text-zinc-400"
                th={exp.companyTh}
                en={exp.companyEn}
              />
            </div>
            <BilingualStack
              className="max-w-2xl text-base text-zinc-300 leading-relaxed"
              th={exp.descriptionTh}
              en={exp.descriptionEn}
            />
            {exp.contributions && (
              <ul
                aria-label={t("สิ่งที่ทำ", "What I did")}
                className="grid gap-x-8 gap-y-4 pt-2 lg:grid-cols-3"
              >
                {exp.contributions.map((contrib) => (
                  <li key={contrib.labelEn} className="space-y-1">
                    <BilingualStack
                      as="span"
                      className="block text-sm font-semibold text-white"
                      th={contrib.labelTh}
                      en={contrib.labelEn}
                    />
                    <BilingualStack
                      className="text-sm text-zinc-400 leading-relaxed"
                      th={contrib.descTh}
                      en={contrib.descEn}
                    />
                  </li>
                ))}
              </ul>
            )}
            <p className="text-sm text-zinc-400 leading-relaxed">
              <span className="text-zinc-300">{t("ทักษะ:", "Skills:")}</span>{" "}
              {exp.skills.join(", ")}
            </p>
          </div>
        </m.article>
      ))}

      {reference && (
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          variants={FADE_UP}
          className="grid gap-x-8 gap-y-4 rounded-xl border border-line bg-surface p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]"
        >
          <BilingualStack
            as="span"
            className="text-sm text-zinc-400"
            th="บุคคลอ้างอิงทางวิชาการ"
            en="Academic reference"
          />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-0.5">
              <BilingualStack
                as="h3"
                className="text-lg font-semibold text-white tracking-tight"
                th={reference.nameTh}
                en={reference.nameEn}
              />
              <BilingualStack
                className="text-sm text-zinc-400"
                th={reference.roleTh}
                en={reference.roleEn}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {reference.phone && (
                <a href={telHref(reference.phone)} className={REFERENCE_LINK}>
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span>{reference.phone}</span>
                </a>
              )}
              {reference.email && (
                <a
                  href={`mailto:${reference.email}`}
                  className={REFERENCE_LINK}
                >
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>{reference.email}</span>
                </a>
              )}
            </div>
          </div>
        </m.div>
      )}
    </section>
  );
};

export default ExperienceTimeline;
