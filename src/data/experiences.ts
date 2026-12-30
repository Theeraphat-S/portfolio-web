import { ExperienceItem } from "../types";

export const experiencesData: ExperienceItem[] = [
  {
    year: "2026",
    yearTh: "2569",
    yearEn: "2026",
    periodTh: "มี.ค. 2569 — ส.ค. 2569",
    periodEn: "MAR 2026 — AUG 2026",
    roleTh: "Mobile Developer Intern (นักศึกษาฝึกงาน)",
    roleEn: "Mobile Developer Intern",
    companyTh: "บริษัท ฝากด้วย โลจิสติกส์ แอนด์ ดิจิทัล แพลตฟอร์ม จำกัด",
    companyEn: "Fakduai Logistics and Digital Platform Co., Ltd.",
    locationTh: "เชียงใหม่, ประเทศไทย",
    locationEn: "Chiang Mai, Thailand",
    type: "internship",
    badgeTh: "การฝึกงานวิชาชีพ",
    badgeEn: "Industry internship",
    descriptionTh:
      "ทำงานในทีมพัฒนาแอป Pinto และระบบจัดการ ณ จุดขาย (POS) ด้วย Flutter/Dart และเชื่อมต่อฟีเจอร์เข้ากับ REST API ของบริษัท",
    descriptionEn:
      "Worked in the team building the Pinto app and a retail POS system with Flutter/Dart, connecting features to the company's REST APIs.",
    contributions: [
      {
        labelEn: "Pinto app",
        labelTh: "แอป Pinto",
        descEn:
          "Built state management for the hybrid WebView menus and the Chat Streaks feature. Both shipped in the production app.",
        descTh:
          "พัฒนา State Management ของเมนู WebView และฟีเจอร์ Chat Streaks ซึ่งขึ้นแอปที่ใช้งานจริงแล้วทั้งคู่",
      },
      {
        labelEn: "POS checkout",
        labelTh: "ระบบคิดเงิน POS",
        descEn:
          "Built checkout that queues sales in SQLite when the network drops, then resends them over the REST API without double charges.",
        descTh:
          "พัฒนาการคิดเงินที่เก็บรายการลงคิว SQLite เมื่อเน็ตหลุด แล้วส่งซ้ำผ่าน REST API โดยไม่คิดเงินซ้ำ",
      },
      {
        labelEn: "Collaboration & delivery",
        labelTh: "การส่งมอบงานร่วมกับทีม",
        descEn:
          "Worked in Agile sprints with the team, using Git and GitHub for version control.",
        descTh:
          "ทำงานร่วมกับทีมผ่านกระบวนการ Agile/Scrum และจัดการเวอร์ชันซอร์สโค้ดด้วย Git/GitHub",
      },
    ],
    skills: ["Flutter", "Dart", "State management", "REST API", "Git", "Agile"],
  },
  {
    year: "2023 — 2025",
    yearTh: "2566 — 2568",
    yearEn: "2023 — 2025",
    periodTh: "4 ภาคการศึกษา",
    periodEn: "4 semesters",
    roleTh: "ผู้ช่วยสอนประจำภาควิชา (Teaching Assistant - TA)",
    roleEn: "Undergraduate Teaching Assistant (TA)",
    companyTh: "สาขาวิชาเทคโนโลยีสารสนเทศ มหาวิทยาลัยแม่โจ้",
    companyEn: "Department of Information Technology, Maejo University",
    locationTh: "เชียงใหม่, ประเทศไทย",
    locationEn: "Chiang Mai, Thailand",
    type: "ta",
    badgeTh: "ผู้ช่วยสอน",
    badgeEn: "Teaching assistant",
    descriptionTh:
      "สอนเสริมและตอบคำถามให้นักศึกษารุ่นน้องรวม 4 ภาคการศึกษา ใน 3 รายวิชา ได้แก่ การโปรแกรมฝั่งไคลเอนต์ ระบบฐานข้อมูล และตรรกะและเทคนิคการเขียนโปรแกรม",
    descriptionEn:
      "Helped junior undergraduates through 3 core courses over 4 semesters: client-side web programming, database systems, and programming logic.",
    skills: [
      "Mentoring",
      "Client-side web",
      "Database systems",
      "Programming logic",
      "Communication",
    ],
  },
  {
    year: "2025",
    yearTh: "2568",
    yearEn: "2025",
    periodTh: "กันยายน 2568",
    periodEn: "September 2025",
    roleTh: "วิทยากรรับเชิญ (Guest Speaker)",
    roleEn: "Guest speaker",
    companyTh: 'โครงการ "เริ่มต้นใช้ AI อย่างชาญฉลาดเพื่อการศึกษา"',
    companyEn: '"Smart AI for Education" Workshop',
    locationTh: "โรงเรียนจักรคำคณาทร, จ.ลำพูน",
    locationEn: "Jakkhumkhanathorn School, Lamphun",
    type: "speaker",
    badgeTh: "วิทยากรบรรยาย",
    badgeEn: "Guest speaker",
    descriptionTh:
      "ได้รับเชิญเป็นวิทยากรบรรยายและจัดเวิร์กช็อปให้แก่นักเรียน ม.4 ห้อง Gifted Computer โรงเรียนจักรคำคณาทร ในหัวข้อการประยุกต์ใช้ AI เพื่อการเรียนรู้และการเขียนโปรแกรมอย่างมีจริยธรรม",
    descriptionEn:
      "Invited speaker leading a practical workshop for M.4 Gifted Computer students at Jakkhumkhanathorn School on using generative AI for learning and on ethical programming.",
    skills: [
      "AI education",
      "Prompt engineering",
      "Public speaking",
      "Workshop facilitation",
    ],
  },
];
