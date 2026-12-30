import { PortfolioData } from "../types";
import { personalData } from "./personal";
import { moreProjectsData, projectsData } from "./projects";
import { skillCategoriesData } from "./skills";
import { experiencesData } from "./experiences";

export const portfolioData: PortfolioData = {
  personal: personalData,
  projects: projectsData,
  skillCategories: skillCategoriesData,
  experiences: experiencesData,
};

export {
  personalData,
  projectsData,
  moreProjectsData,
  skillCategoriesData,
  experiencesData,
};
export { aboutData } from "./about";
export { footerLabels } from "./uiLabels";
export { BEATS_BY_PROJECT } from "./scrollytellingBeats";
export {
  STORY_CHAPTERS,
  bridgeFor,
  chapterFor,
  chapterNumber,
} from "./chapters";
export * from "../types";
export { ncdsDemo, pintoDemo, posDemo } from "./deviceDemos";
