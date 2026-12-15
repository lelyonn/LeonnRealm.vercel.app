import { useEffect } from "react";
import { ProjectDetailView } from "./components/projects/ProjectDetailView";
import type { HubSectionId } from "./components/layout/SidebarRail";
import { blogPosts, projects, siteConfig, uiCopy } from "./data/portfolio";
import { useLanguage } from "./hooks/useLanguage";
import { useTheme } from "./hooks/useTheme";
import { BlogPage } from "./pages/BlogPage";
import { CertificatesPage } from "./pages/CertificatesPage";
import { HomePage } from "./pages/HomePage";
import { useRoute } from "./router";

export default function App() {
  const { page, slug, navigate } = useRoute();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const copy = uiCopy[lang];

  const activeProject = page === "projects" && slug ? projects.find((p) => p.slug === slug) ?? null : null;
  const activePost = page === "blog" && slug ? blogPosts.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title[lang]} | ${siteConfig.name}`;
      return;
    }
    if (activePost) {
      document.title = `${activePost.title[lang]} | ${siteConfig.name}`;
      return;
    }
    if (page === "certificates") {
      document.title = `${copy.certificatesPageTitle} | ${siteConfig.name}`;
      return;
    }
    document.title = `${siteConfig.name} | ${copy.docTitleSuffix}`;
  }, [page, activeProject, activePost, lang, copy]);

  if (activeProject) {
    return (
      <ProjectDetailView
        project={activeProject}
        onBack={() => navigate("home", null, "projects")}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  if (page === "blog" && slug) {
    return (
      <BlogPage
        slug={slug}
        onBack={() => navigate("home", null, "writing")}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  if (page === "certificates") {
    return (
      <CertificatesPage
        onBack={() => navigate("home", null, "credentials")}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  const initialSection: HubSectionId =
    page === "projects"
      ? "projects"
      : page === "blog"
        ? "writing"
        : "about";

  return (
    <HomePage
      navigate={navigate}
      initialSection={initialSection}
      lang={lang}
      onChangeLang={setLang}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  );
}
