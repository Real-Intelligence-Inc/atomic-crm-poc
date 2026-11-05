import { useEffect } from "react";

type Branding = { title?: string | null; favicon?: string | null };
const DEFAULT_TITLE = "Real CRM";

/** Ensure the current branded favicon wins over the static fallback and stale browser caches. */
export function BrandingHead({ title, favicon }: Branding) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE;
    const selected = favicon || "/favicon.ico";
    const url = new URL(selected, window.location.href);
    url.searchParams.set("crm_favicon_v", String(Date.now()));

    document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach((link) => {
      link.remove();
    });

    const link = document.createElement("link");
    link.rel = "icon";
    link.setAttribute("data-crm-branding", "true");
    link.href = url.toString();
    document.head.appendChild(link);
  }, [title, favicon]);
  return null;
}
