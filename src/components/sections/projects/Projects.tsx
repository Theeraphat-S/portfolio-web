import React, { Suspense, useEffect, useState } from "react";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { m } from "motion/react";
import { FADE_UP, IN_VIEW } from "../../../lib/motion";
import { CHAPTER_OFFSET, scrollToElement } from "../../../lib/lenis";
import { useLanguage } from "../../../context/LanguageContext";
import { portfolioData, bridgeFor, moreProjectsData } from "../../../data";
import { ProjectItem } from "../../../types";
import { EditorialCaseStudy } from "./EditorialCaseStudy";
import { ChapterEyebrow } from "../../ChapterEyebrow";
import { ArrowUpRight } from "../../icons/Icons";
import { ChunkBoundary } from "../../ChunkBoundary";
import { createChunk } from "../../../lib/lazyChunk";
import { CASE_PARAM } from "../../../lib/caseParam";

const modalChunk = createChunk(() => import("./modal/ProjectModal"));

const projectFromUrl = (): ProjectItem | null => {
  const id = new URLSearchParams(window.location.search).get(CASE_PARAM);
  return portfolioData.projects.find((project) => project.id === id) ?? null;
};

const urlWithCase = (id: string | null) => {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(CASE_PARAM, id);
  else url.searchParams.delete(CASE_PARAM);
  return url;
};

export const Projects: React.FC = () => {
  const { t } = useLanguage();
  const [selectedModalProject, setSelectedModalProject] =
    useState<ProjectItem | null>(projectFromUrl);
  const [modalLoaded, setModalLoaded] = useState(selectedModalProject !== null);
  const [ProjectModal, setProjectModal] = useState(modalChunk.create);
  // Opening adds a history entry, so Back closes the case study instead of leaving the site.
  useEffect(() => {
    const syncFromUrl = () => {
      const project = projectFromUrl();
      setSelectedModalProject(project);
      if (project) setModalLoaded(true);
    };
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);
  const closeModal = () => {
    setSelectedModalProject(null);
    if (window.history.state?.openedCase) {
      // Cleared first, so a double click cannot go back twice.
      window.history.replaceState(null, "");
      window.history.back();
    } else {
      window.history.replaceState(null, "", urlWithCase(null));
    }
  };
  const handleModalError = () => {
    setModalLoaded(false);
    closeModal();
    setProjectModal(modalChunk.create);
  };
  const openModal = (project: ProjectItem) => {
    setModalLoaded(true);
    setSelectedModalProject(project);
    window.history.pushState({ openedCase: true }, "", urlWithCase(project.id));
  };

  return (
    <section id="work" className="relative py-12 sm:py-24 border-b border-line">
      <div id="projects" className="absolute -top-24 pointer-events-none" />

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="space-y-6 mb-10 sm:mb-16"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
          <ChapterEyebrow id="work" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <BilingualStack
              as="h2"
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight"
              th={"3 โปรเจกต์ที่ได้ลงมือพัฒนา"}
              en={"Three projects I built and worked on"}
            />
            <ChapterBridge
              bridge={bridgeFor("work")}
              className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed"
            />
          </div>

          <nav
            aria-label={t("ข้ามไปยังโปรเจกต์", "Jump to a project")}
            className="flex flex-wrap items-center gap-2 self-start md:self-auto text-sm shrink-0"
          >
            {portfolioData.projects.map((project: ProjectItem) => (
              <a
                key={project.id}
                href={`#case-${project.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement(`case-${project.id}`, CHAPTER_OFFSET);
                }}
                className="chip btn-lift px-3 min-h-11 lg:min-h-9 font-semibold text-zinc-300 hover:text-signal hover:border-signal transition"
              >
                {project.shortName ?? project.titleEn}
              </a>
            ))}
          </nav>
        </div>
      </m.div>

      <div className="space-y-12 sm:space-y-24">
        {portfolioData.projects.map((project: ProjectItem, index: number) => (
          <EditorialCaseStudy
            key={project.id}
            project={project}
            index={index}
            onSelect={openModal}
            onPrefetch={modalChunk.prefetch}
          />
        ))}
      </div>

      <div className="mt-12 sm:mt-16">
        <h3 className="text-xl font-semibold tracking-tight text-white">
          {t("งาน Flutter อื่น ๆ", "More Flutter work")}
        </h3>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
          {moreProjectsData.map((project) => (
            <li key={project.name} className="border-t border-line">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-4"
              >
                <span className="flex items-center gap-1.5 text-base font-semibold text-white transition-colors group-hover:text-signal">
                  {project.name}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <BilingualStack
                  as="span"
                  className="mt-1 block text-sm leading-relaxed text-zinc-300"
                  th={project.descTh}
                  en={project.descEn}
                />
                <span className="mt-1 block font-mono text-xs text-zinc-400">
                  {project.tech}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {modalLoaded && (
        <ChunkBoundary onError={handleModalError}>
          <Suspense fallback={null}>
            <ProjectModal project={selectedModalProject} onClose={closeModal} />
          </Suspense>
        </ChunkBoundary>
      )}
    </section>
  );
};

export default Projects;
