import type { SkillCategory } from "../types";

export const skillCategoriesData: SkillCategory[] = [
  {
    nameTh: "การพัฒนาโมบายแอป",
    nameEn: "Mobile development",
    skills: [
      {
        name: "Flutter",
        descTh: "พัฒนา UI แบบเนทีฟข้ามแพลตฟอร์มสำหรับ iOS และ Android",
        descEn: "Cross-platform native iOS & Android UI development",
      },
      {
        name: "Dart",
        tech: ["Dart", "Flutter"],
        descTh: "การเขียนโปรแกรมแบบอะซิงโครนัส, OOP, Streams, Generics",
        descEn: "Asynchronous programming, OOP, Streams, Generics",
      },
      {
        name: "BLoC / Cubit",
        tech: ["BLoC"],
        descTh: "การจัดการ state ที่คาดเดาได้",
        descEn: "Predictable state management",
      },
      {
        name: "Provider",
        descTh: "การจัดการ state แบบรีแอกทีฟที่มีน้ำหนักเบา",
        descEn: "Lightweight reactive state management",
      },
      {
        name: "Android Studio",
        descTh: "ตั้งค่าบิลด์เนทีฟ, ดีบัก, อีมูเลเตอร์",
        descEn: "Native build configs, debugging, emulators",
      },
      {
        name: "Clean Architecture",
        descTh: "แยกเลเยอร์ Domain, Data และ Presentation",
        descEn: "Domain, Data, and Presentation layer separation",
      },
    ],
  },
  {
    nameTh: "ภาษาโปรแกรมและเว็บเทคโนโลยี",
    nameEn: "Languages & web stack",
    skills: [
      {
        name: "Java",
        descTh: "พื้นฐาน OOP, โครงสร้างข้อมูล, พื้นฐานงานแบ็กเอนด์",
        descEn: "Core OOP, Data structures, Backend foundation",
      },
      {
        name: "JavaScript / TS",
        descTh: "ES6+ สมัยใหม่, Async/Await, มาตรฐานเว็บ",
        descEn: "Modern ES6+, Async/Await, Web standards",
      },
      {
        name: "HTML5 & CSS3",
        descTh: "Semantic markup, เลย์เอาต์แบบ Responsive",
        descEn: "Semantic markup, Responsive layouts",
      },
      {
        name: "Go (Golang)",
        descTh: "พื้นฐานการเขียนเซอร์วิสและ concurrency",
        descEn: "Basics of services and concurrency",
      },
      {
        name: "React",
        descTh: "สถาปัตยกรรมคอมโพเนนต์, Hooks, SPA สมัยใหม่",
        descEn: "Component architecture, Hooks, Modern SPAs",
      },
      {
        name: "Spring Boot",
        descTh: "พัฒนา REST API ด้วย Java",
        descEn: "REST API development with Java",
      },
    ],
  },
  {
    nameTh: "ฐานข้อมูลและเครื่องมือ",
    nameEn: "Databases & tools",
    skills: [
      {
        name: "MySQL",
        descTh: "ออกแบบฐานข้อมูลเชิงสัมพันธ์, คิวรีที่ซับซ้อน, การทำ Index",
        descEn: "Relational DB design, Complex queries, Indexing",
      },
      {
        name: "Oracle Database",
        descTh: "คิวรี SQL, ทริกเกอร์, วิว",
        descEn: "SQL queries, triggers, views",
      },
      {
        name: "Git & GitHub",
        tech: ["Git / GitHub"],
        descTh: "ควบคุมเวอร์ชัน, เวิร์กโฟลว์แบบแตกแบรนช์, รีวิว PR",
        descEn: "Version control, Branching workflows, PR reviews",
      },
      {
        name: "VS Code & Eclipse",
        descTh: "IDE หลักที่ใช้ ตั้งค่าร่วมกับส่วนขยาย",
        descEn: "Primary IDEs, set up with extensions",
      },
      {
        name: "REST API & Postman",
        tech: ["REST API", "Postman"],
        descTh: "ทดสอบ API, Mock server, ตรวจสอบรีเควสต์",
        descEn: "API testing, Mock servers, Request inspection",
      },
    ],
  },
];
