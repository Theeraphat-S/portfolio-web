import React from "react";
import { m } from "motion/react";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { aboutData, bridgeFor } from "../../../data";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { useLanguage } from "../../../context/LanguageContext";

export const AboutBento: React.FC = () => {
  const { t } = useLanguage();
  const about = aboutData;
  const bridge = bridgeFor("about");

  return (
    <section id="about" className="py-16 sm:py-24 border-b border-line">
      <ChapterBridge
        as="h2"
        bridge={about.headline}
        unlit={0.3}
        end="end 60%"
        className="max-w-5xl text-[1.75rem] sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.25] text-pretty"
      />

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="mt-10 sm:mt-14"
      >
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-2">
          <BilingualStack
            className="text-base text-zinc-300 leading-relaxed"
            th={bridge.th}
            en={bridge.en}
          />
          <BilingualStack
            className="text-base text-zinc-400 leading-relaxed"
            th={about.practiceTh}
            en={about.practiceEn}
          />
        </div>

        <dl
          aria-label={t(about.credentialsLabelTh, about.credentialsLabelEn)}
          className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {about.credentials.map((item) => (
            <div key={item.id} className="border-t border-line pt-4">
              <dt className="flex items-baseline justify-between gap-3 text-sm text-zinc-400">
                <BilingualStack as="span" th={item.labelTh} en={item.labelEn} />
                <BilingualStack
                  as="span"
                  className="font-mono text-xs tabular-nums whitespace-nowrap"
                  th={item.periodTh}
                  en={item.periodEn}
                />
              </dt>
              <dd className="mt-2 space-y-1">
                <BilingualStack
                  className="text-base font-medium text-zinc-100 leading-snug"
                  th={item.valueTh}
                  en={item.valueEn}
                />
                <BilingualStack
                  className="text-sm text-zinc-400 leading-normal"
                  th={item.detailTh}
                  en={item.detailEn}
                />
              </dd>
            </div>
          ))}
        </dl>
      </m.div>
    </section>
  );
};

export default AboutBento;
