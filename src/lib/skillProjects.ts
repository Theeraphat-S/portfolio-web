import type { MoreProject, ProjectItem, SkillDetail } from "../types";

const uses = (technologies: string[], skill: SkillDetail): boolean => {
  const names = (skill.tech ?? [skill.name]).map((n) => n.toLowerCase());
  return technologies.some((tech) => names.includes(tech.toLowerCase()));
};

/** Reads the projects' own technology lists, so the skill table cannot claim more than they do. */
export const projectsUsing = (
  skill: SkillDetail,
  projects: ProjectItem[],
  more: MoreProject[],
) => ({
  featured: projects.filter((p) => uses(p.technologies, skill)),
  own: more.filter((p) => uses(p.tech.split(", "), skill)),
});
