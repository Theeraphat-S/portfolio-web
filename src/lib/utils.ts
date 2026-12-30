import type { ProjectMetric } from "../types";
import type { Language } from "../context/types";

export function getMetricValue(metric: ProjectMetric, lang: Language): string {
  return (lang === "th" ? metric.valueTh : metric.valueEn) ?? metric.value;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/\D/g, "")}`;
}
