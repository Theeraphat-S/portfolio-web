import React from "react";
import { X } from "../../../icons/Icons";
import { useLanguage } from "../../../../context/LanguageContext";
import { ProjectItem } from "../../../../types";

interface ProjectModalHeaderProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectModalHeader: React.FC<ProjectModalHeaderProps> = ({
  project,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const displayYear =
    lang === "th"
      ? project.yearTh || project.year
      : project.yearEn || project.year;

  return (
    <div className="flex items-start justify-between gap-4 pb-4 border-b border-line shrink-0">
      <div>
        <p className="mb-1.5 flex gap-3 font-mono text-xs text-zinc-400">
          <span>{project.tag}</span>
          <span>{displayYear}</span>
        </p>
        <h3
          id="project-modal-title"
          className="text-xl sm:text-2xl font-semibold text-white tracking-tight"
        >
          {lang === "th" ? project.titleTh : project.titleEn}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-0.5">
          {lang === "th" ? project.subtitleTh : project.subtitleEn}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="chip btn-lift justify-center size-11 text-zinc-400 hover:text-white hover:border-signal transition shrink-0 cursor-pointer"
        aria-label={t("ปิดหน้าต่าง", "Close modal")}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
