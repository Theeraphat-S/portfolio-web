import React, { useState, useRef, useEffect } from "react";
import { flushSync } from "react-dom";
import { BilingualStack } from "../../BilingualStack";
import { ChapterBridge } from "../../ChapterBridge";
import { m, useReducedMotion } from "motion/react";
import { BEAT_COMMIT, FADE_UP, IN_VIEW } from "../../../lib/motion";
import {
  BeatSignal,
  DeviceFrame,
  SAFE_BOTTOM,
  SAFE_TOP,
} from "../../mobile-mockup/DeviceFrame";
import { createStreamEvent } from "../../../lib/streamUtils";
import { BLoCStreamEvent } from "../../../types/stream";
import {
  Github,
  Phone,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  FileText,
} from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { portfolioData, bridgeFor } from "../../../data";
import { ChapterEyebrow } from "../../ChapterEyebrow";
import { telHref } from "../../../lib/utils";

// Each coordinate tile is one link: the whole card is the target, and its
// label and value together are the link's accessible name.
const CONTACT_TILE =
  "group block min-h-11 p-3.5 rounded-lg bg-surface border-[1.5px] border-edge hover:border-signal btn-lift space-y-1 transition";
const TILE_LABEL = "flex items-center gap-1.5 text-xs font-mono text-zinc-400 ";
const TILE_VALUE =
  "flex items-center gap-1 text-sm font-semibold text-zinc-200 group-hover:text-signal transition-colors";
const TILE_ARROW =
  "w-3 h-3 text-zinc-400 group-hover:text-signal transition-colors";

type Field = "name" | "message";

const LIMITS: Record<Field, number> = { name: 100, message: 1500 };

const findErrors = (data: Record<Field, string>) => {
  const errors: Partial<Record<Field, true>> = {};
  if (!data.name.trim()) errors.name = true;
  if (!data.message.trim()) errors.message = true;
  return errors;
};

const DRAFT_OPENED = "DraftOpened";
const DRAFT_INVALID = "FormInvalid";

const ERROR_TEXT: Record<Field, { th: string; en: string }> = {
  name: {
    th: "กรุณาใส่ชื่อหรือชื่อบริษัท",
    en: "Please enter your name or company.",
  },
  message: {
    th: "กรุณาเขียนข้อความสั้น ๆ",
    en: "Please write a short message.",
  },
};

// 16px text on phones: iOS Safari zooms the page when a smaller input gets focus.
const inputClass = (invalid: boolean) =>
  `w-full px-3.5 py-2.5 rounded-lg bg-void border-[1.5px] ${
    invalid
      ? "border-rose-400 focus-visible:outline-rose-400"
      : "border-edge focus:border-signal"
  } shadow-[inset_2px_2px_0_var(--color-slab)] text-base sm:text-sm text-white placeholder-zinc-400 transition-colors`;

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, true>>>({});
  const [lastEvent, setLastEvent] = useState<BLoCStreamEvent | null>(null);
  const [signal, setSignal] = useState<BeatSignal | null>(null);
  const reduceMotion = useReducedMotion();
  const copyTimerRef = useRef<number | null>(null);

  const updateField = (field: Field, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = personal.email;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findErrors(formData);
    // Render the error text before moving focus, so the field is announced
    // together with the message its aria-describedby now points at.
    flushSync(() => setErrors(found));
    const firstInvalid = (["name", "message"] as Field[]).find(
      (field) => found[field],
    );
    // One event per submit, valid or not, like each beat in the case studies.
    setLastEvent(
      createStreamEvent({
        projectId: "contact",
        source: "ContactSection",
        type: "bloc_event",
        tag: "EVENT",
        name: "DraftSubmitted",
        stateName: firstInvalid ? DRAFT_INVALID : DRAFT_OPENED,
        details: firstInvalid
          ? "Name or message is empty; no draft opened."
          : "Opened a mailto: draft in the visitor's email app.",
      }),
    );
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const name = formData.name.trim();
    const message = formData.message.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
    // The success is the section's one lit moment; reduced motion skips it.
    if (!reduceMotion) {
      setSignal((prev) => ({ key: (prev?.key ?? 0) + 1, direction: 1 }));
    }
  };

  return (
    <section
      id="contact"
      className="pt-12 pb-12 sm:pt-24 sm:pb-16 border-b border-line"
    >
      {/* Section Eyebrow */}
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={IN_VIEW}
        variants={FADE_UP}
        className="flex items-center justify-between pb-6 mb-8 sm:mb-12 border-b border-line"
      >
        <ChapterEyebrow id="contact" />
        <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
          {t("ช่องทางติดต่อ", "Get in touch")}
        </span>
      </m.div>

      {/* Asymmetric 2-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-start">
        {/* Left Column (Monumental Headline, Availability, Primary Email CTA & Coordinates) */}
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          variants={FADE_UP}
          className="lg:col-span-6 xl:col-span-7 space-y-6 sm:space-y-8"
        >
          {/* Availability Status Badge */}
          <div className="badge-live px-3 py-1 min-h-[1.75rem]">
            <span className="w-1.5 h-1.5 rounded-full bg-live" />
            <span className="">
              {lang === "th"
                ? "เปิดรับตำแหน่ง Junior Mobile"
                : "Open for junior mobile roles"}
            </span>
          </div>

          {/* Monumental Headline */}
          <div className="space-y-1">
            <h2 className="text-4xl sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.2] text-white min-h-[3.6em] flex flex-col justify-end">
              <span className="block text-white">
                {lang === "th" ? "กำลังมองหา" : "Looking for"}
              </span>{" "}
              <span className="block text-white">
                {lang === "th" ? "ตำแหน่ง Junior" : "a junior"}
              </span>{" "}
              <span className="block text-white">
                {lang === "th" ? "Flutter dev" : "Flutter role"}
              </span>
            </h2>
          </div>

          {/* Value Proposition Narrative */}
          <ChapterBridge
            bridge={bridgeFor("contact")}
            className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-xl"
          />

          {/* Prominent Primary Email CTA Card */}
          <div className="bezel">
            <div className="bezel-core p-3.5 sm:p-[1.125rem] bg-surface/80 border border-line hover:border-signal/30 transition space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>{t("อีเมล", "Email")}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center min-h-11 lg:min-h-0 text-base sm:text-xl font-semibold text-white hover:text-signal transition-colors break-all"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor-text="COPY"
                  aria-live="polite"
                  aria-label={
                    copied
                      ? t(
                          "คัดลอกอีเมลเรียบร้อยแล้ว",
                          "Email address copied to clipboard",
                        )
                      : t(
                          "คัดลอกที่อยู่อีเมลลงคลิปบอร์ด",
                          "Copy email address to clipboard",
                        )
                  }
                  className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-lg bg-surface text-primary hover:text-signal border-[1.5px] border-primary hover:border-signal shadow-hard-xs btn-lift text-sm font-semibold cursor-pointer transition self-start sm:self-auto shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t("คัดลอกแล้ว", "Copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t("คัดลอกอีเมล", "Copy email")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Coordinates in Clean Hairline Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <a href={telHref(personal.phone)} className={CONTACT_TILE}>
              <span className={TILE_LABEL}>
                <Phone className="w-3 h-3 text-primary" aria-hidden="true" />
                <span>{t("โทรศัพท์", "Phone")}</span>
              </span>
              <span className={TILE_VALUE}>{personal.phone}</span>
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="VISIT"
              className={CONTACT_TILE}
            >
              <span className={TILE_LABEL}>
                <Github className="w-3 h-3 text-primary" aria-hidden="true" />
                <span>{t("โปรไฟล์ GitHub", "GitHub profile")}</span>
              </span>
              <span className={TILE_VALUE}>
                <span>github.com/{personal.githubUsername}</span>
                <ArrowUpRight className={TILE_ARROW} aria-hidden="true" />
              </span>
            </a>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-text="RESUME"
              className={`${CONTACT_TILE} sm:col-span-2`}
            >
              <span className={TILE_LABEL}>
                <FileText className="w-3 h-3 text-primary" aria-hidden="true" />
                <span>
                  {t(personal.resumeLabel.th, personal.resumeLabel.en)}
                </span>
              </span>
              <span className={TILE_VALUE}>
                <span>
                  {t(personal.resumeLinkLabel.th, personal.resumeLinkLabel.en)}
                </span>
                <ArrowUpRight className={TILE_ARROW} aria-hidden="true" />
              </span>
            </a>
          </div>
        </m.div>

        {/* Right Column: the story ends on the same phone the case studies
            ran on. The draft is written on its screen, and opening it logs
            one event below the device, like a beat commit. */}
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          variants={FADE_UP}
          className="lg:col-span-6 xl:col-span-5"
        >
          <DeviceFrame
            tone="light"
            label={t("ร่างอีเมลถึงผม", "Email draft to me")}
            signal={signal}
          >
            <div className="absolute inset-0 flex flex-col bg-surface text-ink font-sans">
              <header
                className={`${SAFE_TOP} shrink-0 bg-void border-b border-line`}
              >
                <div className="px-4 pt-2 pb-3 space-y-1">
                  <BilingualStack
                    as="h3"
                    className="text-base font-semibold text-white tracking-tight"
                    th={"เขียนอีเมลถึงผม"}
                    en={"Write an email"}
                  />
                  <BilingualStack
                    className="text-xs text-zinc-400 leading-snug"
                    th={"เปิดเป็นร่างในแอปอีเมลของคุณ แล้วกดส่งจากแอปนั้น"}
                    en={"This opens a draft in your email app. Send it there."}
                  />
                </div>
              </header>

              {draftOpened ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex-1 min-h-0 flex flex-col justify-center gap-3 px-4 ${SAFE_BOTTOM}`}
                >
                  <span className="text-sm font-semibold text-primary">
                    {lang === "th" ? "เปิดร่างอีเมลแล้ว" : "Email draft opened"}
                  </span>
                  <span className="text-sm text-zinc-300 leading-relaxed">
                    {lang === "th"
                      ? "หากแอปอีเมลเปิดขึ้น กรุณากดส่งจากแอปนั้น หากไม่เปิด ให้คัดลอกที่อยู่อีเมลไปเขียนข้อความเอง"
                      : "If your email app opened, send the draft there. If it did not, copy my email address and write the message yourself."}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="btn-editorial btn-editorial-tonal btn-sm cursor-pointer"
                    >
                      {copied
                        ? t("คัดลอกแล้ว", "Copied")
                        : t("คัดลอกอีเมล", "Copy email address")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftOpened(false)}
                      className="min-h-11 text-xs font-mono text-primary hover:text-signal hover:underline cursor-pointer"
                    >
                      {lang === "th" ? "แก้ไขข้อความ" : "Edit message"}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className={`flex-1 min-h-0 flex flex-col gap-3 px-4 pt-3 ${SAFE_BOTTOM}`}
                >
                  <p className="flex items-baseline gap-2 pb-2.5 border-b border-line text-xs">
                    <span className="font-mono text-zinc-400 shrink-0">
                      {t("ถึง", "To")}
                    </span>
                    <span className="text-zinc-200 truncate">
                      {personal.email}
                    </span>
                  </p>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-zinc-400 block"
                    >
                      {lang === "th" ? "ชื่อ / บริษัท" : "Name / Company"}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={LIMITS.name}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder={
                        lang === "th"
                          ? "เช่น สมชาย, บริษัท เอบีซี"
                          : "e.g. Jane Lee, Acme Studio"
                      }
                      className={inputClass(!!errors.name)}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-rose-300"
                      >
                        {t(ERROR_TEXT.name.th, ERROR_TEXT.name.en)}
                      </p>
                    )}
                  </div>

                  <div className="flex-1 min-h-0 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-mono text-zinc-400 block"
                    >
                      {lang === "th" ? "ข้อความ" : "Message"}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      maxLength={LIMITS.message}
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={`contact-message-count${
                        errors.message ? " contact-message-error" : ""
                      }`}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      placeholder={
                        lang === "th"
                          ? "ตำแหน่งงาน ทีม หรือโปรเจกต์ที่อยากคุยด้วย"
                          : "The role, team, or project you have in mind"
                      }
                      className={`${inputClass(!!errors.message)} flex-1 min-h-24 resize-none`}
                    />
                    <div className="flex items-start justify-between gap-3">
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="text-xs text-rose-300"
                        >
                          {t(ERROR_TEXT.message.th, ERROR_TEXT.message.en)}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span
                        id="contact-message-count"
                        className={`text-xs font-mono tabular-nums shrink-0 ${
                          formData.message.length >= LIMITS.message
                            ? "text-rose-300"
                            : "text-zinc-400"
                        }`}
                      >
                        {formData.message.length.toLocaleString()} /{" "}
                        {LIMITS.message.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    data-cursor-text="DISPATCH"
                    className="btn-editorial btn-editorial-primary w-full min-h-11 px-12 cursor-pointer shrink-0"
                  >
                    <span>
                      {lang === "th"
                        ? "เปิดร่างในแอปอีเมล"
                        : "Open email draft"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="cta-icon absolute right-2 inset-y-0 my-auto bg-void/15"
                    >
                      <Send className="w-3.5 h-3.5 text-void" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </DeviceFrame>

          <DraftEventLine event={lastEvent} animate={!reduceMotion} />
        </m.div>
      </div>
    </section>
  );
};

/**
 * One-row event log under the contact device, in the dock's style. It shows
 * only the latest event; a new one streams in on the beat-commit clock.
 */
const DraftEventLine: React.FC<{
  event: BLoCStreamEvent | null;
  animate: boolean;
}> = ({ event, animate }) => {
  const { t } = useLanguage();
  return (
    <div className="w-full max-w-[318px] mx-auto mt-3 rounded-xl bg-dock/95 border border-line p-2 font-mono text-xs min-h-[2.75rem] flex items-center">
      {event ? (
        <m.div
          key={event.id}
          initial={
            animate
              ? { opacity: 0, clipPath: "inset(0% 100% 0% 0% round 8px)" }
              : false
          }
          animate={{
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 8px)",
            transitionEnd: { clipPath: "none" },
          }}
          transition={BEAT_COMMIT}
          title={event.details}
          className="relative w-full flex items-center gap-1.5 min-w-0 rounded-lg bg-black/40 px-2 py-1.5"
        >
          {animate && (
            <m.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-lg border border-signal/45"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: BEAT_COMMIT.ease }}
            />
          )}
          <span className="px-1.5 py-0.5 rounded bg-sky-950/80 text-sky-400 font-semibold border border-sky-800/40 shrink-0">
            {event.tag}
          </span>
          <span className="text-white font-medium shrink-0">{event.name}</span>
          <span className="text-zinc-400 shrink-0" aria-hidden="true">
            ➔
          </span>
          <span
            className={`truncate min-w-0 px-1.5 py-0.5 rounded border ${
              event.stateName === DRAFT_INVALID
                ? "text-rose-300 bg-rose-400/10 border-rose-400/20"
                : "text-primary bg-primary/10 border-primary/20"
            }`}
          >
            {event.stateName}
          </span>
        </m.div>
      ) : (
        <span className="px-2 text-zinc-400">
          {t(
            "กดเปิดร่างแล้ว event จะขึ้นตรงนี้",
            "Opening the draft logs an event here.",
          )}
        </span>
      )}
    </div>
  );
};

export default ContactSection;
