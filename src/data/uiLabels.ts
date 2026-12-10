/** Accessible names for icon-only and terse controls, in both languages. */
export const footerLabels = {
  github: { th: "โปรไฟล์ GitHub", en: "GitHub profile" },
  email: { th: "ส่งอีเมล", en: "Email" },
  backToTop: { th: "เลื่อนกลับขึ้นด้านบน", en: "Scroll back to top" },
  // Median mean frame time, unthrottled, 1440×900; ADR 0008 has the method.
  frameTime: {
    th: "เลื่อนหน้าได้ 7.1 ms ต่อเฟรม",
    en: "Scrolls at 7.1 ms per frame",
  },
  frameTimeSource: {
    th: " วิธีวัดอยู่ใน ADR 0008 บน GitHub (วัดเมื่อ 5 ธ.ค. 2026)",
    en: " How it was measured: ADR 0008 on GitHub (measured 5 Dec 2026)",
  },
  frameTimeUrl:
    "https://github.com/Theeraphat-S/portfolio-web/blob/main/docs/adr/0008-orbital-backdrop.md",
} as const;
