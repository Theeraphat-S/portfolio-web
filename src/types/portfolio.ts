export interface ProjectMetric {
  labelTh: string;
  labelEn: string;
  value: string;
  valueTh?: string;
  valueEn?: string;
}

export interface ArchitectureLayer {
  nameTh: string;
  nameEn: string;
  noteTh: string;
  noteEn: string;
  mine: boolean;
}

export interface AppScreenshot {
  src: string;
  altTh: string;
  altEn: string;
}

export interface ProjectVersion {
  nameTh: string;
  nameEn: string;
  yearTh: string;
  yearEn: string;
  noteTh: string;
  noteEn: string;
  repoUrl?: string;
  screens?: AppScreenshot[];
}

export interface StoreLink {
  store: string;
  url: string;
}

export interface MoreProject {
  name: string;
  descTh: string;
  descEn: string;
  tech: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  subtitleEn: string;
  year: string;
  yearTh?: string;
  yearEn?: string;
  tag: string;
  descriptionTh: string;
  descriptionEn: string;
  problemTh?: string;
  problemEn?: string;
  decisionRationaleTh?: string;
  decisionRationaleEn?: string;
  tradeOffsTh?: string;
  tradeOffsEn?: string;
  evidenceTh?: string;
  evidenceEn?: string;
  outcomeTh?: string;
  outcomeEn?: string;
  highlightsTh: string[];
  highlightsEn: string[];
  technologies: string[];
  metrics: ProjectMetric[];
  architectureTh: string;
  architectureEn: string;
  layers?: ArchitectureLayer[];
  versions?: ProjectVersion[];
  storeLinks?: StoreLink[];
  githubUrl?: string;
  repositoryType?: "public" | "private" | "commercial";
  repositoryNoticeTh?: string;
  repositoryNoticeEn?: string;
  shortName?: string;
  origin?: "capstone" | "internship";
  proofTh?: string;
  proofEn?: string;
}

export type ExperienceType = "internship" | "academic" | "speaker" | "ta";

export interface ExperienceContribution {
  labelTh: string;
  labelEn: string;
  descTh: string;
  descEn: string;
}

export interface ExperienceItem {
  year: string;
  yearTh?: string;
  yearEn?: string;
  periodTh: string;
  periodEn: string;
  roleTh: string;
  roleEn: string;
  companyTh: string;
  companyEn: string;
  locationTh: string;
  locationEn: string;
  type: ExperienceType;
  badgeTh: string;
  badgeEn: string;
  descriptionTh: string;
  descriptionEn: string;
  contributions?: ExperienceContribution[];
  skills: string[];
}

export interface EducationInfo {
  degreeTh: string;
  degreeEn: string;
  universityTh: string;
  universityEn: string;
  yearsTh: string;
  yearsEn: string;
}

export interface ReferenceInfo {
  nameTh: string;
  nameEn: string;
  roleTh: string;
  roleEn: string;
  phone?: string;
  email: string;
}

export interface PersonalInfo {
  nameTh: string;
  nameEn: string;
  nickname: string;
  specialty: string;
  titleTh: string;
  titleEn: string;
  /** Must appear in both taglines: the Hero underlines it. */
  mainStack: string;
  taglineTh: string;
  taglineEn: string;
  email: string;
  phone: string;
  github: string;
  githubUsername: string;
  resumeUrl: BilingualText;
  resumeLabel: BilingualText;
  resumeLinkLabel: BilingualText;
  heroLocationTh: string;
  heroLocationEn: string;
  education: EducationInfo;
  reference?: ReferenceInfo;
  homeCity: HomeCity;
}

export interface HomeCity {
  code: string;
  lat: number;
  lon: number;
}

export interface AboutHeadline {
  lead: string;
  highlight: string;
  rest: string;
}

export interface AboutCredential {
  id: string;
  labelTh: string;
  labelEn: string;
  valueTh: string;
  valueEn: string;
  detailTh: string;
  detailEn: string;
  periodTh: string;
  periodEn: string;
}

export interface AboutContent {
  headlineTh: AboutHeadline;
  headlineEn: AboutHeadline;
  practiceTh: string;
  practiceEn: string;
  credentialsLabelTh: string;
  credentialsLabelEn: string;
  credentials: AboutCredential[];
}

export interface SkillDetail {
  name: string;
  descTh: string;
  descEn: string;
}

export interface SkillCategory {
  nameTh: string;
  nameEn: string;
  skills: SkillDetail[];
}

export interface StoryBeat {
  id: string;
  badgeTh: string;
  badgeEn: string;
  titleTh: string;
  titleEn: string;
  descriptionTh: string;
  descriptionEn: string;
  streamTag: string;
  streamState: string;
  streamDetails: string;
  streamPayload: Record<string, unknown>;
}

export interface ChapterWorld {
  body: "sun" | "neptune" | "saturn" | "jupiter" | "mars" | "earth";
  nameTh: string;
  nameEn: string;
}

export interface StoryChapter {
  id: string;
  world: ChapterWorld;
  labelTh: string;
  labelEn: string;
  bridge?: BilingualText;
}

export interface PortfolioData {
  personal: PersonalInfo;
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
}

export interface BilingualText {
  th: string;
  en: string;
}

export type PintoMenuVisual = "noodles" | "salad" | "drink" | "dessert";

export interface PintoMenuItem {
  id: string;
  name: BilingualText;
  price: number;
  visual: PintoMenuVisual;
}

export interface PosDemoItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  qty: number;
}

export interface QueuedOrder {
  id: string;
  total: number;
  itemCount: number;
}
