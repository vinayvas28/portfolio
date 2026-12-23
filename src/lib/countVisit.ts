import { assistant } from "../data/content";

// "portfolio-" prefix: other sites on the same github.io address share this storage.
const KEY = "portfolio-visitor";

// Counts each browser once. Opening the site with ?me marks the browser as Vinay's, so it is never counted.
export async function countVisit() {
  if (!import.meta.env.PROD || !assistant.logUrl || navigator.webdriver) return;
  try {
    const url = new URL(location.href);
    if (url.searchParams.has("me")) {
      localStorage.setItem(KEY, "me");
      // Drop ?me so a copied link doesn't exclude other people.
      url.searchParams.delete("me");
      history.replaceState(null, "", url);
      return;
    }
    if (localStorage.getItem(KEY)) return;
    const res = await fetch(`${assistant.logUrl}/visit`, { method: "POST", keepalive: true });
    if (res.ok) localStorage.setItem(KEY, "counted");
  } catch {
    /* storage blocked or offline: not counted, the page is unaffected */
  }
}
