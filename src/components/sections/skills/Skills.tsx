import React, { useState } from "react";
import { m } from "motion/react";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { RevealHeading } from "../../RevealHeading";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { CHAPTER_OFFSET, scrollToElement } from "../../../lib/lenis";
import { projectsUsing } from "../../../lib/skillProjects";
import { useLanguage } from "../../../context/LanguageContext";
import { portfolioData, bridgeFor, moreProjectsData } from "../../../data";

const { projects, skillCategories } = portfolioData;

const categories = skillCategories.map((category) => ({
  ...category,
  skills: category.skills.map((skill) => {
    const { featured, own } = projectsUsing(skill, projects, moreProjectsData);
    return { ...skill, featured, own, isProven: featured.length > 0 };
  }),
}));
const proven = categories.flatMap((c) => c.skills.filter((s) => s.isProven));
const others = categories.map((c) => ({
  ...c,
  skills: c.skills.filter((s) => !s.isProven),
}));

export const Skills: React.FC = () => {
  const { t } = useLanguage();
  // Pointing at a project picks out every skill it used.
  const [lit, setLit] = useState<string | null>(null);

  const linkProps = (key: string) => ({
    onPointerEnter: () => setLit(key),
    onPointerLeave: () => setLit(null),
    onFocus: () => setLit(key),
    onBlur: () => setLit(null),
    className: `inline-flex items-center max-lg:min-h-11 underline decoration-edge underline-offset-4 transition-colors hover:text-signal ${
      lit === key ? "text-white" : lit ? "text-zinc-500" : "text-zinc-300"
    }`,
  });

  return (
    <section
      id="capabilities"
      className="relative py-16 sm:py-24 border-b border-line"
    >
      <div id="skills" className="absolute -top-24 pointer-events-none" />

      <RevealHeading id="capabilities" />
      <ChapterBridge
        bridge={bridgeFor("capabilities")}
        className="max-w-3xl text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
      />

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="mt-10 sm:mt-12"
      >
        <h3 className="text-base font-semibold text-white">
          <BilingualStack
            as="span"
            th="ใช้ในโปรเจกต์ไหนบ้าง"
            en="Where I used each one"
          />
        </h3>
        <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface px-5 sm:px-6">
          {proven.map((skill) => (
            <li
              key={skill.name}
              className="grid gap-x-5 gap-y-1.5 py-3 lg:grid-cols-[minmax(0,1fr)_6.5rem_4.25rem_4.25rem_12rem] lg:items-baseline"
            >
              <div className="lg:flex lg:items-baseline lg:gap-4">
                <span className="block shrink-0 text-base font-semibold text-white lg:w-[9.5rem]">
                  {skill.name}
                </span>
                <BilingualStack
                  as="span"
                  className="block text-sm text-zinc-400 leading-normal"
                  th={skill.descTh}
                  en={skill.descEn}
                />
              </div>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:contents">
                <span className="sr-only">{t("ใช้ใน", "Used in")}</span>
                {projects.map((project) => (
                  <span key={project.id} className="max-lg:empty:hidden">
                    {skill.featured.includes(project) && (
                      <a
                        href={`#case-${project.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToElement(`case-${project.id}`, CHAPTER_OFFSET);
                        }}
                        {...linkProps(project.id)}
                      >
                        {project.shortName ?? project.titleEn}
                      </a>
                    )}
                  </span>
                ))}
                <span className="flex flex-wrap gap-x-4 gap-y-1 max-lg:empty:hidden">
                  {skill.own.map((project) => (
                    <a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...linkProps(project.name)}
                    >
                      {project.name}
                    </a>
                  ))}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 text-base font-semibold text-white">
          <BilingualStack
            as="span"
            th="เครื่องมืออื่นที่เคยใช้"
            en="Other tools I have used"
          />
        </h3>
        <div className="mt-4 grid gap-x-8 gap-y-6 lg:grid-cols-4">
          {others.map((category) => (
            <div
              key={category.nameEn}
              className={`border-t border-line pt-4 ${category.skills.length > 3 ? "lg:col-span-2" : ""}`}
            >
              <BilingualStack
                as="span"
                className="text-sm text-zinc-400"
                th={category.nameTh}
                en={category.nameEn}
              />
              <ul
                className={`mt-3 grid gap-x-8 gap-y-3 ${category.skills.length > 3 ? "sm:grid-cols-2" : ""}`}
              >
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <span className="block text-sm font-semibold text-zinc-100">
                      {skill.name}
                    </span>
                    <BilingualStack
                      as="span"
                      className="block text-sm text-zinc-400 leading-normal"
                      th={skill.descTh}
                      en={skill.descEn}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </m.div>
    </section>
  );
};

export default Skills;
