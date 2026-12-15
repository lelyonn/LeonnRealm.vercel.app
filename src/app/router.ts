import { useCallback, useEffect, useState } from "react";
import type { Page, RouteState } from "./types";

const legacyRedirects: Record<string, RouteState> = {
  "/projects/pt-vulnapp-pentest-assessment": {
    page: "blog",
    slug: "cyber-academy-penetration-testing-challenge",
  },
};

function parsePath(rawPath: string): RouteState {
  const cleaned = rawPath.replace(/^#/, "").replace(/\/+$/, "") || "/";
  const lowerCleaned = cleaned.toLowerCase();
  if (legacyRedirects[lowerCleaned]) {
    return legacyRedirects[lowerCleaned];
  }

  const segments = cleaned.split("/").filter(Boolean);

  if (segments.length === 0) return { page: "home", slug: null };

  const head = segments[0].toLowerCase();
  const slug = segments[1] ? decodeURIComponent(segments[1]) : null;

  if (head === "about") return { page: "about", slug: null };
  if (head === "projects") return { page: "projects", slug };
  if (head === "blog") return { page: "blog", slug };
  if (head === "certificates") return { page: "certificates", slug: null };

  return { page: "home", slug: null };
}

function resolveRoute(): RouteState {
  try {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#/")) {
      return parsePath(hash);
    }
    const resolved = parsePath(window.location.pathname);
    const cleanedPath = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    if (legacyRedirects[cleanedPath]) {
      window.history.replaceState({}, "", buildHref(resolved.page, resolved.slug));
    }
    return resolved;
  } catch {
    return { page: "home", slug: null };
  }
}

export function buildHref(page: Page, slug?: string | null): string {
  const base =
    page === "home"
      ? "/"
      : slug
        ? `/${page}/${encodeURIComponent(slug)}`
        : `/${page}`;

  try {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get("lang");
    if (langParam === "id" || langParam === "en") {
      return `${base}?lang=${langParam}`;
    }
  } catch {
    // Ignore search param errors
  }
  return base;
}

export function useRoute() {
  const [route, setRoute] = useState<RouteState>(() => resolveRoute());

  const navigate = useCallback(
    (to: Page, slug?: string | null, anchorId?: string) => {
      const targetUrl = buildHref(to, slug);
      try {
        const fullUrl = anchorId ? `${targetUrl}#${anchorId}` : targetUrl;
        window.history.pushState({}, "", fullUrl);
      } catch {
        // Fallback for restricted contexts
      }

      setRoute({ page: to, slug: slug ?? null });

      if (anchorId) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" });
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    []
  );

  useEffect(() => {
    const onRoute = () => setRoute(resolveRoute());
    window.addEventListener("popstate", onRoute);
    window.addEventListener("hashchange", onRoute);
    return () => {
      window.removeEventListener("popstate", onRoute);
      window.removeEventListener("hashchange", onRoute);
    };
  }, []);

  return {
    page: route.page,
    slug: route.slug,
    navigate,
  };
}
