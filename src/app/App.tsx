import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ProjectDetailView } from "./components/projects/ProjectDetailView";
import type { HubSectionId } from "./components/layout/SidebarRail";
import { blogPosts, projects, siteConfig, uiCopy } from "./data/portfolio";
import { useLanguage } from "./hooks/useLanguage";
import { useTheme } from "./hooks/useTheme";
import { BlogPage } from "./pages/BlogPage";
import { CertificatesPage } from "./pages/CertificatesPage";
import { HomePage } from "./pages/HomePage";
import { buildHref, useRoute } from "./router";

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute("content", content);
}

export default function App() {
  const { page, slug, navigate } = useRoute();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const copy = uiCopy[lang];

  const activeProject = page === "projects" && slug ? projects.find((p) => p.slug === slug) ?? null : null;
  const activePost = page === "blog" && slug ? blogPosts.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    let title = `${siteConfig.name} | ${copy.docTitleSuffix}`;
    let description = siteConfig.sidebarBio[lang];
    let path = "/";

    if (activeProject) {
      title = `${activeProject.title[lang]} | ${siteConfig.name}`;
      description = activeProject.blurb[lang];
      path = `/projects/${encodeURIComponent(activeProject.slug)}`;
    } else if (activePost) {
      title = `${activePost.title[lang]} | ${siteConfig.name}`;
      description = activePost.excerpt[lang];
      path = `/blog/${encodeURIComponent(activePost.slug)}`;
    } else if (page === "certificates") {
      title = `${copy.certificatesPageTitle} | ${siteConfig.name}`;
      description = copy.certificatesPageSubtitle;
      path = "/certificates";
    } else if (page === "projects" || page === "blog") {
      path = buildHref(page);
    }

    const canonicalUrl = `${siteConfig.domain}${path}`;
    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", canonicalUrl);
  }, [page, activeProject, activePost, lang, copy]);

  const content = activeProject ? (
    <ProjectDetailView
      project={activeProject}
      onBack={() => navigate("home", null, "projects")}
      lang={lang}
      onChangeLang={setLang}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  ) : page === "blog" && slug ? (
    <BlogPage
      slug={slug}
      onBack={() => navigate("home", null, "writing")}
      lang={lang}
      onChangeLang={setLang}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  ) : page === "certificates" ? (
    <CertificatesPage
      onBack={() => navigate("home", null, "credentials")}
      lang={lang}
      onChangeLang={setLang}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  ) : (
    <HomePage
      navigate={navigate}
      initialSection={
        page === "projects"
          ? "projects"
          : page === "blog"
            ? "writing"
            : ("about" satisfies HubSectionId)
      }
      lang={lang}
      onChangeLang={setLang}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  );

  return (
    <>
      {content}
      <Analytics />
    </>
  );
}
