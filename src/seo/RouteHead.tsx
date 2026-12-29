import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { resolveHead } from "./head";
import { getSeoForPath } from "./routes";

const setAttr = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/**
 * Keeps the <head> in sync with the current route after in-app navigation.
 * On first load the prerendered HTML already carries the same tags.
 */
export const RouteHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = resolveHead(getSeoForPath(pathname));
    document.title = head.title;
    setAttr('meta[name="description"]', "content", head.description);
    setAttr('link[rel="canonical"]', "href", head.canonical);
    setAttr('meta[property="og:title"]', "content", head.ogTitle);
    setAttr('meta[property="og:description"]', "content", head.ogDescription);
    setAttr('meta[property="og:url"]', "content", head.canonical);
    setAttr('meta[name="twitter:title"]', "content", head.twitterTitle);
    setAttr('meta[name="twitter:description"]', "content", head.twitterDescription);

    const existing = document.head.querySelector('meta[name="robots"][data-route-head]');
    if (head.robots) {
      const robots = existing ?? document.createElement("meta");
      robots.setAttribute("name", "robots");
      robots.setAttribute("content", head.robots);
      robots.setAttribute("data-route-head", "");
      if (!existing) document.head.appendChild(robots);
    } else {
      existing?.remove();
    }
  }, [pathname]);

  return null;
};
