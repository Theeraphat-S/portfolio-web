import React from "react";
import { ArrowUp, Github, Mail } from "./icons/Icons";
import { useLanguage } from "../context/LanguageContext";
import { portfolioData } from "../data/portfolioData";
import { footerLabels } from "../data/uiLabels";
import { scrollToTop } from "../lib/lenis";
import { BilingualStack } from "./BilingualStack";

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-void text-zinc-400 text-xs pt-12 pb-20 min-[90rem]:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <BilingualStack
          as="span"
          className="font-semibold text-white text-center sm:text-left"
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

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="chip btn-lift justify-center size-11 text-zinc-400 hover:text-signal hover:border-signal transition"
            aria-label={t(footerLabels.github.th, footerLabels.github.en)}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="chip btn-lift justify-center size-11 text-zinc-400 hover:text-signal hover:border-signal transition"
            aria-label={t(footerLabels.email.th, footerLabels.email.en)}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 min-h-11 text-sm font-medium text-zinc-400 hover:text-signal chip btn-lift hover:border-signal transition cursor-pointer"
          >
            <ArrowUp aria-hidden="true" className="w-4 h-4" />
            <BilingualStack
              as="span"
              th={footerLabels.backToTop.th}
              en={footerLabels.backToTop.en}
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
