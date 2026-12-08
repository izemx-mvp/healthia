import { useEffect, useLayoutEffect } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Puts the right theme attribute on <html> in the browser: data-site="sinnova" for /ma,
 * data-brand="<id>" for the country sites.
 *
 * The root shell already renders it on the server, but React does not patch <html> attributes
 * when the served HTML does not match (static hosting / SPA fallback serving one prebuilt page
 * for every URL, or client-side navigation between the two sites). Without this, /ma kept
 * Healthia's tokens in production: no Sinnova colors, white text on a light page.
 */
export function useHtmlTheme(theme: { site: "sinnova" } | { brand: string }) {
  const key = "site" in theme ? `site:${theme.site}` : `brand:${theme.brand}`;
  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    if (key.startsWith("site:")) {
      html.setAttribute("data-site", key.slice(5));
      html.removeAttribute("data-brand");
    } else {
      html.setAttribute("data-brand", key.slice(6));
      html.removeAttribute("data-site");
    }
  }, [key]);
}
