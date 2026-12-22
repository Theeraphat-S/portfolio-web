import { BilingualText, StoryChapter } from "../types";

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "intro",
    world: { body: "sun", nameTh: "ดวงอาทิตย์", nameEn: "Sun", au: 0 },
    labelTh: "แนะนำตัว",
    labelEn: "Intro",
  },
  {
    id: "about",
    world: { body: "neptune", nameTh: "เนปจูน", nameEn: "Neptune", au: 30.1 },
    labelTh: "แนวคิด",
    labelEn: "Approach",
    bridge: {
      th: "พื้นฐานเหล่านี้มาจากการเรียนเทคโนโลยีสารสนเทศที่มหาวิทยาลัยแม่โจ้ (2565–2569) และการเขียน Flutter จริง ตั้งแต่แอปคัดกรองสุขภาพในโปรเจกต์จบ ไปจนถึงแอป Hybrid WebView และระบบคิดเงิน POS ที่ทำงานต่อได้เมื่อออฟไลน์ระหว่างฝึกงาน",
      en: "I learned them studying Information Technology at Maejo University (2022–2026) and building with Flutter: a health-screening app for my capstone, then a hybrid WebView app and an offline-capable POS checkout during my internship.",
    },
  },
  {
    id: "work",
    world: { body: "saturn", nameTh: "เสาร์", nameEn: "Saturn", au: 9.6 },
    labelTh: "ผลงานเด่น",
    labelEn: "Selected work",
    bridge: {
      th: "นี่คือที่ที่ได้ใช้พื้นฐานเหล่านั้นจริง โปรเจกต์จบ 1 ชิ้น และงานระหว่างฝึกงาน 2 ชิ้น แต่ละกรณีศึกษาเล่าว่าผมทำส่วนไหน ตัดสินใจอะไร และได้เรียนรู้อะไร",
      en: "Here is where those fundamentals went to work: one capstone app and two internship projects. Each case study shows the part I built, the decisions involved, and what I learned.",
    },
  },
  {
    id: "capabilities",
    world: { body: "jupiter", nameTh: "พฤหัสบดี", nameEn: "Jupiter", au: 5.2 },
    labelTh: "ความสามารถ",
    labelEn: "Capabilities",
    bridge: {
      th: "เบื้องหลังโปรเจกต์เหล่านั้นคือชุดเครื่องมือนี้ Flutter และ Dart เป็นเครื่องมือหลัก พร้อมประสบการณ์ด้านเว็บ Backend และฐานข้อมูลจากการเรียนและการฝึกงาน",
      en: "Behind those projects is this toolkit. Flutter and Dart are my main tools, with hands-on web, backend and database work from university and my internship.",
    },
  },
  {
    id: "timeline",
    world: { body: "mars", nameTh: "อังคาร", nameEn: "Mars", au: 1.5 },
    labelTh: "ประสบการณ์",
    labelEn: "Experience",
    bridge: {
      th: "ทักษะเหล่านั้นฝึกมาจากบทบาทเหล่านี้ ฝึกงานเป็น Mobile Developer ที่ได้ส่งฟีเจอร์ขึ้นแอปที่ใช้งานจริง เป็นผู้ช่วยสอน 4 ภาคการศึกษา และเป็นวิทยากรรับเชิญด้าน AI ให้โรงเรียนมัธยม",
      en: "Those skills came from these roles: a mobile developer internship where I shipped features to a live app, four semesters as a teaching assistant, and a guest talk on AI for high-school students.",
    },
  },
  {
    id: "contact",
    world: { body: "earth", nameTh: "โลก", nameEn: "Earth", au: 1 },
    labelTh: "ติดต่อ",
    labelEn: "Contact",
    bridge: {
      th: "ก้าวต่อไปคือทีมที่ได้เรียนรู้และเติบโตไปด้วยกัน พร้อมร่วมงานตำแหน่ง Junior Mobile Developer (Flutter & Dart) แบบเต็มเวลา อยู่เชียงใหม่ (GMT+7) และทำงานได้ทั้ง Onsite, Hybrid และ Remote",
      en: "The next step is a team to keep learning with. I am looking for a full-time junior Mobile Developer role (Flutter & Dart), based in Chiang Mai, Thailand (GMT+7) and open to onsite, hybrid, or remote work.",
    },
  },
];

export const chapterNumber = (id: string): string => {
  const index = STORY_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index < 0) throw new Error(`Unknown chapter "${id}"`);
  return String(index + 1).padStart(2, "0");
};

export const chapterFor = (id: string): StoryChapter => {
  const chapter = STORY_CHAPTERS.find((c) => c.id === id);
  if (!chapter) throw new Error(`Unknown chapter "${id}"`);
  return chapter;
};

export const bridgeFor = (id: string): BilingualText => {
  const bridge = STORY_CHAPTERS.find((chapter) => chapter.id === id)?.bridge;
  if (!bridge) throw new Error(`Chapter "${id}" has no bridge line`);
  return bridge;
};
