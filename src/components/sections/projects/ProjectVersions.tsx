import React from "react";
import { ArrowUpRight, Github } from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { ProjectVersion } from "../../../types";
import { BilingualStack } from "../../BilingualStack";

interface ProjectVersionsProps {
  versions: ProjectVersion[];
}

export const ProjectVersions: React.FC<ProjectVersionsProps> = ({
  versions,
}) => {
  const { t } = useLanguage();
  const screens = versions.flatMap((version) => version.screens ?? []);

  return (
    <div className="space-y-5">
      <ul
        aria-label={t("เวอร์ชันของแอป", "Versions of the app")}
        className="grid gap-x-8 gap-y-5 sm:grid-cols-2"
      >
        {versions.map((version) => (
          <li key={version.nameEn} className="min-w-0 space-y-1">
            <BilingualStack
              as="span"
              className="text-xs font-mono text-zinc-400"
              th={version.yearTh}
              en={version.yearEn}
            />
            <BilingualStack
              className="text-sm font-semibold text-white"
              th={version.nameTh}
              en={version.nameEn}
            />
            <BilingualStack
              className="text-sm leading-relaxed text-zinc-300"
              th={version.noteTh}
              en={version.noteEn}
            />
            {version.repoUrl && (
              <a
                href={version.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-zinc-200 underline underline-offset-4 transition-colors hover:text-signal"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t("ดูซอร์สโค้ดบน GitHub", "Source on GitHub")}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
      {screens.length > 0 && (
        <figure className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {screens.map((screen) => (
              <a
                key={screen.src}
                href={screen.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-signal"
              >
                <img
                  src={screen.src}
                  alt={t(screen.altTh, screen.altEn)}
                  width={600}
                  height={1304}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </a>
            ))}
          </div>
          <figcaption>
            <BilingualStack
              as="span"
              className="text-xs text-zinc-400"
              th="หน้าจอจริงของเวอร์ชันออฟไลน์ ข้อมูลในภาพเป็นข้อมูลจำลอง"
              en="Real screens from the offline version, showing demo data. The app is in Thai."
            />
          </figcaption>
        </figure>
      )}
    </div>
  );
};

export default ProjectVersions;
