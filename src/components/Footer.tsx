import React from "react";
import { ArrowUp, ArrowUpRight, Github, Mail } from "./icons/Icons";
import { useLanguage } from "../context/LanguageContext";
import { portfolioData } from "../data/portfolioData";
import { footerLabels } from "../data/uiLabels";
import { scrollToTop } from "../lib/lenis";
import { BilingualStack } from "./BilingualStack";

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const arrow = (
    <ArrowUpRight
      aria-hidden="true"
      className="inline w-3 h-3 ml-1 align-[-1px] text-zinc-400 group-hover:text-signal transition-colors"
    />
  );

  return (
    <footer className="relative z-10 border-t border-line bg-void text-zinc-400 text-xs py-12 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Author. Location already sits in the hero and contact. */}
        {/* Both languages share one cell, so the footer keeps the
            taller height and toggling TH/EN never moves it. */}
        <BilingualStack
          as="span"
          className="font-mono font-semibold text-white tracking-tight min-w-[170px] text-center sm:text-left"
          th={
            <>
              &copy; {year} {portfolioData.personal.nameTh}
            </>
          }
          en={
            <>
              &copy; {year} {portfolioData.personal.nameEn}
            </>
          }
        />

        {/* Center: a measured figure instead of a stack list, linked to
            the ADR that shows how it was measured. */}
        <a
          href={footerLabels.frameTimeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center min-h-11 font-mono text-xs text-zinc-300 hover:text-signal transition-colors"
        >
          {/* The arrow sits inside each language, so it hugs the shorter
              Thai line instead of the reserved English width. */}
          <BilingualStack
            as="span"
            className="text-center"
            th={
              <>
                {footerLabels.frameTime.th}
                {arrow}
              </>
            }
            en={
              <>
                {footerLabels.frameTime.en}
                {arrow}
              </>
            }
          />
          <span className="sr-only">
            {t(
              footerLabels.frameTimeSource.th,
              footerLabels.frameTimeSource.en,
            )}
          </span>
        </a>

        {/* Right: Social Links & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-text="GITHUB"
            className="chip btn-lift justify-center size-11 text-zinc-400 hover:text-signal hover:border-signal transition"
            aria-label={t(footerLabels.github.th, footerLabels.github.en)}
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${portfolioData.personal.email}`}
            data-cursor-text="EMAIL"
            className="chip btn-lift justify-center size-11 text-zinc-400 hover:text-signal hover:border-signal transition"
            aria-label={t(footerLabels.email.th, footerLabels.email.en)}
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            data-cursor-text="TOP"
            className="inline-flex items-center gap-1.5 px-4 min-h-11 text-xs font-mono font-medium text-zinc-400 hover:text-signal chip btn-lift hover:border-signal transition cursor-pointer group"
            aria-label={t(footerLabels.backToTop.th, footerLabels.backToTop.en)}
          >
            <ArrowUp
              aria-hidden="true"
              className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform"
            />
            <span>TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
