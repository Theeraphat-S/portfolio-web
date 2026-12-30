import { CASE_PARAM } from "./caseParam";

export const PRELOADER_SEEN_KEY = "portfolio_preloader_seen";

export const willPlayPreloader = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(PRELOADER_SEEN_KEY) === "1") return false;
  } catch {}
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const connection = (navigator as { connection?: { saveData?: boolean } })
    .connection;
  if (connection?.saveData) return false;
  const { hash, search } = window.location;
  return hash.length <= 1 && !new URLSearchParams(search).has(CASE_PARAM);
};
