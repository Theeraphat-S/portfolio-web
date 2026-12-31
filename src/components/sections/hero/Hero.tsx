import React, { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { BEAT_COMMIT, FADE_UP, STAGGER } from "../../../lib/motion";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  Github,
  Pause,
  Play,
} from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { CHAPTER_OFFSET, scrollToElement } from "../../../lib/lenis";
import { personalData, portfolioData } from "../../../data";
import { BilingualStack } from "../../BilingualStack";
import { HeroPhones } from "./HeroPhones";
import { telHref } from "../../../lib/utils";

const COMMIT_DELAY = 0.45;

const FOOT_LINK =
  "inline-flex min-h-11 items-center gap-1.5 text-zinc-300 underline underline-offset-4 transition-colors hover:text-signal";

const Intro: React.FC<{ text: string }> = ({ text }) => {
  const [before, after] = text.split(personalData.mainStack);
  return (
    <>
      {before}
      <strong className="text-white font-medium">
        {personalData.mainStack}
      </strong>
      {after}
    </>
  );
};

interface HeroProps {
  ready?: boolean;
  skyMoves: boolean;
  skyPaused: boolean;
  onToggleSky: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  ready = true,
  skyMoves,
  skyPaused,
  onToggleSky,
}) => {
  const { lang, t, toggleLang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  // Behind the opening the last phone leads, so the ring turns once as it lifts.
  const front = ready ? selected : portfolioData.projects.length - 1;
  const openCase = (id: string) =>
    scrollToElement(`case-${id}`, CHAPTER_OFFSET);

  return (
    <section
      id="intro"
      className="relative pt-4 sm:pt-6 pb-12 lg:pb-6 border-b border-line"
    >
      <m.div
        variants={STAGGER}
        initial="hidden"
        animate={ready ? "visible" : "hidden"}
        className="space-y-6 sm:space-y-8 short:space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/profile.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-full object-cover border border-white/[0.12]"
            />
            <h1 className="flex flex-col gap-0.5 min-w-0 leading-snug tracking-normal">
              <span className="text-base sm:text-lg font-semibold text-white">
                {lang === "th" ? personalData.nameTh : personalData.nameEn}{" "}
                <span className="font-normal text-zinc-400">
                  ({personalData.nickname})
                </span>
              </span>
              <span className="text-sm font-normal text-zinc-300">
                {lang === "th" ? personalData.titleTh : personalData.titleEn}{" "}
                <span className="text-zinc-500" aria-hidden="true">
                  ·
                </span>{" "}
                {personalData.specialty}
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Keeps its space while hidden, so the row never shifts. */}
            <button
              type="button"
              onClick={onToggleSky}
              aria-label={
                skyPaused
                  ? t("เล่นภาพเคลื่อนไหวพื้นหลัง", "Play background animation")
                  : t("หยุดภาพเคลื่อนไหวพื้นหลัง", "Pause background animation")
              }
              className={`chip btn-press size-11 justify-center text-zinc-400 hover:text-white hover:border-primary transition shrink-0 max-sm:order-last ${skyMoves ? "" : "invisible"}`}
            >
              {skyPaused ? (
                <Play className="w-4 h-4" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleLang}
              aria-label={`Switch language. Current language is ${lang.toUpperCase()}`}
              className="chip btn-press min-h-11 px-3 text-sm font-semibold text-zinc-400 hover:text-white hover:border-primary transition shrink-0"
            >
              <span className={lang === "th" ? "text-primary" : ""}>TH</span>
              <span className="px-1.5 text-zinc-600">/</span>
              <span className={lang === "en" ? "text-primary" : ""}>EN</span>
            </button>
            <span className="badge-live justify-center min-w-[170px] px-3 py-1 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-live" />
              <span>{t("เปิดรับตำแหน่งงาน", "Open for roles")}</span>
            </span>
          </div>
        </div>

        <div className="grid gap-x-14 gap-y-8 short:gap-y-5 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr]">
          <div className="@container flex flex-col gap-5 short:gap-4">
            <p className="text-[clamp(2.5rem,14cqi,4.5rem)] font-semibold tracking-[-0.035em] leading-[1.2] text-white whitespace-nowrap short:text-[3.25rem]">
              <m.span variants={FADE_UP} className="block text-white">
                {lang === "th" ? "สร้างโมบายแอป" : "Building"}
              </m.span>
              <m.span variants={FADE_UP} className="block text-white">
                {lang === "th" ? "ที่ใช้งานได้จริง" : "mobile apps"}
              </m.span>
              <m.span variants={FADE_UP} className="block text-primary">
                <span className="relative inline-block">
                  {lang === "th" ? "ด้วย Flutter" : "with Flutter"}
                  {ready && !shouldReduceMotion && (
                    <m.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-[0.06em] h-0.5 origin-left bg-signal"
                      initial={{ scaleX: 0, opacity: 1 }}
                      animate={{ scaleX: 1, opacity: [1, 1, 0] }}
                      transition={{
                        scaleX: { ...BEAT_COMMIT, delay: COMMIT_DELAY },
                        opacity: {
                          ...BEAT_COMMIT,
                          times: [0, 0.7, 1],
                          delay: COMMIT_DELAY,
                        },
                      }}
                    />
                  )}
                </span>
              </m.span>
            </p>
            <BilingualStack
              className="max-w-md text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
              th={<Intro text={personalData.taglineTh} />}
              en={<Intro text={personalData.taglineEn} />}
            />
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement("work", CHAPTER_OFFSET);
                }}
                className="btn-editorial btn-editorial-primary h-12 px-4 sm:w-48 whitespace-nowrap"
              >
                <span>{t("ดูผลงาน", "Explore work")}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={personalData.resumeUrl[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial btn-editorial-outline h-12 px-4 sm:w-48 whitespace-nowrap"
              >
                <span>{t("เปิด CV", "Resume / CV")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <HeroPhones
              front={front}
              onSelect={setSelected}
              onOpen={openCase}
            />
          </div>

          <ul aria-label={t("ผลงานที่ทำ", "What I built")}>
            {portfolioData.projects.map((project, i) => (
              <li key={project.id} className="relative border-t border-line">
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -top-px h-px origin-left bg-signal transition-transform duration-(--dur-slow) ${i === front ? "" : "scale-x-0"}`}
                />
                <a
                  href={`#case-${project.id}`}
                  onPointerEnter={() => setSelected(i)}
                  onFocus={() => setSelected(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    openCase(project.id);
                  }}
                  className="group block py-3 short:py-2"
                >
                  <span
                    className={`block text-base font-semibold transition-colors group-hover:text-signal ${i === front ? "text-white" : "text-zinc-300"}`}
                  >
                    {project.shortName ?? project.titleEn}
                  </span>
                  <BilingualStack
                    as="span"
                    className="block text-sm leading-snug text-zinc-400"
                    th={project.proofTh ?? project.descriptionTh}
                    en={project.proofEn ?? project.descriptionEn}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-zinc-400">
          <span className="flex items-start gap-2">
            <MapPin
              className="w-3.5 h-3.5 shrink-0 mt-[0.25em]"
              aria-hidden="true"
            />
            <BilingualStack
              as="span"
              th={personalData.heroLocationTh}
              en={personalData.heroLocationEn}
            />
          </span>
          <a href={telHref(personalData.phone)} className={FOOT_LINK}>
            {personalData.phone}
          </a>
          <a href={`mailto:${personalData.email}`} className={FOOT_LINK}>
            <BilingualStack as="span" th="ติดต่อทางอีเมล" en="Email me" />
          </a>
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            className={FOOT_LINK}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </m.div>
    </section>
  );
};

export default Hero;
