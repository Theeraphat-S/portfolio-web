/** sessionStorage key: the opening has played in this session. */
export const PRELOADER_SEEN_KEY = "portfolio_preloader_seen";

/**
 * Plays only on a fresh visit that asked for no particular place: not
 * again in the session, not with reduced motion or Save-Data, and not on a
 * deep link such as #case-pos-system.
 */
export const willPlayPreloader = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(PRELOADER_SEEN_KEY) === "1") return false;
  } catch {
    // Storage blocked: play, and the session simply sees it again.
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  const connection = (navigator as { connection?: { saveData?: boolean } })
    .connection;
  if (connection?.saveData) return false;
  return window.location.hash.length <= 1;
};
