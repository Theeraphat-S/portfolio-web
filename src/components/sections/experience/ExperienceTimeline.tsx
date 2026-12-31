import React from "react";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { m } from "motion/react";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { Phone, Mail, MapPin } from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { portfolioData, bridgeFor, chapterFor } from "../../../data";
import { ExperienceItem } from "../../../types";
import { ChapterEyebrow } from "../../ChapterEyebrow";
import { telHref } from "../../../lib/utils";

export const ExperienceTimeline: React.FC = () => {
  const { lang } = useLanguage();
  const { experiences, personal } = portfolioData;
  const { headline } = chapterFor("timeline");

  return (
    <section
      id="timeline"
      className="relative py-12 sm:py-24 border-b border-line"
    >
      <div id="experience" className="absolute -top-24 pointer-events-none" />

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="flex items-center justify-between pb-6 mb-8 sm:mb-12 border-b border-line"
      >
        <ChapterEyebrow id="timeline" />
      </m.div>

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="space-y-4 mb-10 sm:mb-16 max-w-4xl"
      >
        <BilingualStack
          as="h2"
          className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight"
          th={headline?.th}
          en={headline?.en}
        />
        <ChapterBridge
          bridge={bridgeFor("timeline")}
          className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
        />
      </m.div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-4 md:left-[24%] top-3 bottom-6 w-px bg-line pointer-events-none"
        />

        <div className="space-y-10">
          {experiences.map((exp: ExperienceItem, idx: number) => {
            const yearTh = exp.yearTh || exp.year;
            const yearEn = exp.yearEn || exp.year;

            return (
              <m.article
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={IN_VIEW}
                variants={FADE_UP}
                className="relative pb-10 border-b border-line last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col md:flex-row items-start">
                  <div className="md:w-[24%] pl-12 md:pl-0 md:pr-8 shrink-0 mb-4 md:mb-0 space-y-1.5">
                    <BilingualStack
                      as="span"
                      className="text-lg sm:text-xl font-semibold font-mono tracking-tight block text-zinc-200"
                      th={yearTh}
                      en={yearEn}
                    />

                    <BilingualStack
                      as="span"
                      className="text-xs font-mono text-zinc-400 block"
                      th={exp.periodTh}
                      en={exp.periodEn}
                    />

                    <div className="text-sm text-zinc-400 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 mt-[0.2em] shrink-0" />
                      <div className="min-w-0">
                        <BilingualStack
                          as="span"
                          className="block break-words"
                          th={exp.locationTh}
                          en={exp.locationEn}
                        />
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`absolute left-4 md:left-[24%] -translate-x-1/2 top-2.5 size-2.5 rounded-full ring-4 ring-void ${
                      idx === 0 ? "bg-primary" : "bg-zinc-600"
                    }`}
                  />

                  <div className="md:w-[76%] pl-12 md:pl-10 flex-1 space-y-4">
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
                      className="text-sm text-zinc-300 font-normal leading-relaxed max-w-2xl"
                      th={exp.descriptionTh}
                      en={exp.descriptionEn}
                    />

                    {exp.contributions && (
                      <ul
                        aria-label={lang === "th" ? "สิ่งที่ทำ" : "What I did"}
                        className="space-y-3 max-w-2xl"
                      >
                        {exp.contributions.map((contrib) => (
                          <li
                            key={contrib.labelEn}
                            className="grid grid-cols-[auto_1fr] gap-x-3 items-start"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 bg-primary"
                            />
                            <div>
                              <span className="text-sm font-semibold text-white/95">
                                {lang === "th"
                                  ? contrib.labelTh
                                  : contrib.labelEn}
                              </span>
                              <BilingualStack
                                className="text-sm text-zinc-400 leading-relaxed font-normal mt-0.5"
                                th={contrib.descTh}
                                en={contrib.descEn}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      <span className="text-zinc-300">
                        {lang === "th" ? "ทักษะ:" : "Skills:"}
                      </span>{" "}
                      {exp.skills.join(", ")}
                    </p>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>

      {personal.reference && (
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          variants={FADE_UP}
          className="mt-10 sm:mt-14 p-6 rounded-xl bg-surface border border-line flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <BilingualStack
              as="span"
              className="text-xs font-mono text-primary block font-medium"
              th="บุคคลอ้างอิงทางวิชาการ"
              en="Academic reference"
            />
            <BilingualStack
              as="h4"
              className="text-base sm:text-lg font-semibold text-white tracking-tight"
              th={personal.reference.nameTh}
              en={personal.reference.nameEn}
            />
            <BilingualStack
              className="text-xs text-zinc-400"
              th={personal.reference.roleTh}
              en={personal.reference.roleEn}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            {personal.reference.phone && (
              <a
                href={telHref(personal.reference.phone)}
                className="flex items-center min-h-11 lg:min-h-0 px-3.5 py-1.5 chip btn-lift gap-2 text-zinc-300 hover:text-signal hover:border-signal transition"
              >
                <Phone className="w-3.5 h-3.5 text-primary" />
                <span>{personal.reference.phone}</span>
              </a>
            )}
            {personal.reference.email && (
              <a
                href={`mailto:${personal.reference.email}`}
                className="flex items-center min-h-11 lg:min-h-0 px-3.5 py-1.5 chip btn-lift gap-2 text-zinc-300 hover:text-signal hover:border-signal transition"
              >
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>{personal.reference.email}</span>
              </a>
            )}
          </div>
        </m.div>
      )}
    </section>
  );
};

export default ExperienceTimeline;
