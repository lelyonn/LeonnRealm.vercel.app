import { useCallback, useEffect, useState } from "react";
import type { Page, RouteState } from "./types";

function parsePath(rawPath: string): RouteState {
  const cleaned = rawPath.replace(/^#/, "").replace(/\/+$/, "") || "/";
  const segments = cleaned.split("/").filter(Boolean);

  if (segments.length === 0) return { page: "home", slug: null };

  const head = segments[0].toLowerCase();
  const slug = segments[1] ? decodeURIComponent(segments[1]) : null;

  if (head === "about") return { page: "about", slug: null };
  if (head === "projects") return { page: "projects", slug };
  if (head === "blog") return { page: "blog", slug };

  return { page: "home", slug: null };
}

function resolveRoute(): RouteState {
  try {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#/")) {
      return parsePath(hash);
    }
    return parsePath(window.location.pathname);
  } catch {
    return { page: "home", slug: null };
  }
}

export function buildHref(page: Page, slug?: string | null): string {
  if (page === "home") return "/";
  if (slug) return `/${page}/${encodeURIComponent(slug)}`;
  return `/${page}`;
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
