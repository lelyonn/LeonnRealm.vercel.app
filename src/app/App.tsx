import { useEffect } from "react";
import { ProjectDetailView } from "./components/projects/ProjectDetailView";
import type { HubSectionId } from "./components/layout/SidebarRail";
import { projects, siteConfig } from "./data/portfolio";
import { useTheme } from "./hooks/useTheme";
import { BlogPage } from "./pages/BlogPage";
import { HomePage } from "./pages/HomePage";
import { useRoute } from "./router";

export default function App() {
  const { page, slug, navigate } = useRoute();
  const { theme, toggleTheme } = useTheme();

  const activeProject = page === "projects" && slug ? projects.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} | ${siteConfig.name}`;
      return;
    }
    if (page === "blog" && slug) {
      document.title = `Technical Writeup | ${siteConfig.name}`;
      return;
    }
    document.title = `${siteConfig.name} | Full-Stack Web & Cybersecurity Portfolio`;
  }, [page, slug, activeProject]);

  if (activeProject) {
    return (
      <ProjectDetailView
        project={activeProject}
        onBack={() => navigate("home", null, "projects")}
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
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  );
}
