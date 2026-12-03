import { useEffect, useState } from "react";
import { Award, ExternalLink, Eye, FileText, Github, X } from "lucide-react";
import {
  blogPosts,
  competitions,
  coreCapabilities,
  credentials,
  githubRepos,
  leadershipSummary,
  projectCategories,
  projects,
  proofMetrics,
  siteConfig,
} from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";
import type { Credential, CredentialCategory, Page, ProjectCategory } from "../types";
import { SharedFooter } from "../components/layout/SharedFooter";
import { hubSections, SidebarRail, type HubSectionId } from "../components/layout/SidebarRail";
import { ProjectCard } from "../components/projects/ProjectCard";

const credentialCategories: ("All" | CredentialCategory)[] = [
  "All",
  "Cloud & Systems",
  "Networking & Security",
  "Data & Fundamentals",
];

function StickySectionHeading({ title }: { title: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 border-b border-[var(--border)] bg-[var(--background)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] md:-mx-12 md:px-12 lg:sr-only">
      {title}
    </div>
  );
}

export function HomePage({
  navigate,
  initialSection,
  theme,
  onToggleTheme,
}: {
  navigate: (to: Page, slug?: string | null, anchorId?: string) => void;
  initialSection?: HubSectionId;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [activeSection, setActiveSection] = useState<HubSectionId>(initialSection ?? "about");
  const [activeProjectCategory, setActiveProjectCategory] = useState<"All" | ProjectCategory>("All");
  const [activeCredCategory, setActiveCredCategory] = useState<"All" | CredentialCategory>("All");
  const [activePreviewCred, setActivePreviewCred] = useState<Credential | null>(null);

  useEffect(() => {
    if (!activePreviewCred) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePreviewCred(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePreviewCred]);

  const filteredProjects =
    activeProjectCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeProjectCategory);

  const filteredCredentials =
    activeCredCategory === "All"
      ? credentials
      : credentials.filter((c) => c.category === activeCredCategory);

  const jumpToSection = (id: HubSectionId) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (initialSection && initialSection !== "about") {
      window.requestAnimationFrame(() => {
        document.getElementById(initialSection)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [initialSection]);

  useEffect(() => {
    const ids = hubSections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as HubSectionId);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-[var(--foreground)]">
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-16 lg:flex lg:justify-between lg:gap-12 lg:px-16 lg:py-0">
        <SidebarRail
          activeSection={activeSection}
          onJump={jumpToSection}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        <main className="min-w-0 pt-14 lg:w-[54%] lg:py-20">
          {/* 01 ABOUT */}
          <section id="about" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-20">
            <StickySectionHeading title="About" />

            <div className="space-y-4 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
              <p>
                I am {siteConfig.name}, a D3 Informatics Engineering student at Universitas Sebelas Maret (UNS). My day-to-day engineering work focuses on shipping full-stack web applications using Laravel, React, Inertia.js, Next.js, Node.js, and PostgreSQL.
              </p>
              <p>
                In parallel, I build hands-on defensive and offensive security capability: operating a Hybrid Mini SOC (Grafana Loki, CrowdSec IPS, Tailscale ACLs across Proxmox VE and a public VPS), writing Node.js deception honeypot tooling, and conducting grey-box web penetration tests with clear developer remediations.
              </p>
            </div>

            <div className="mt-8 grid gap-5 border-y border-[var(--border)] py-5 sm:grid-cols-2">
              {proofMetrics.map((metric) => (
                <div key={metric.label}>
                  <div
                    className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {metric.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                    {metric.value}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                {leadershipSummary.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {leadershipSummary.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-xs leading-relaxed text-[var(--muted-foreground)] sm:text-sm">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 02 PROJECTS */}
          <section id="projects" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-20">
            <StickySectionHeading title="Projects" />

            <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by track">
              {(["All", ...projectCategories] as const).map((category) => {
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const active = activeProjectCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveProjectCategory(category)}
                    className={
                      "min-h-[36px] rounded-[6px] border px-3 py-1 text-xs font-medium transition-colors " +
                      (active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]")
                    }
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-[8px] border border-dashed border-[var(--border)] p-8 text-center">
                <p className="text-sm text-[var(--muted-foreground)]">
                  No projects match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveProjectCategory("All")}
                  className="mt-3 rounded-[6px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)]"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <ol key={activeProjectCategory} className="motion-swap group/list space-y-2">
                {filteredProjects.map((project) => (
                  <li key={project.slug}>
                    <ProjectCard
                      project={project}
                      onOpen={(slug) => navigate("projects", slug)}
                    />
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* 03 CREDENTIALS & STACK */}
          <section id="credentials" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-20">
            <StickySectionHeading title="Credentials & Stack" />

            <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label="Filter credentials by category">
              {credentialCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCredCategory(category)}
                  className={
                    "min-h-[36px] rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-colors " +
                    (activeCredCategory === category
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                      : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]")
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            <ol key={activeCredCategory} className="motion-swap group/list space-y-2">
              {filteredCredentials.map((cred) => (
                <li
                  key={cred.index}
                  className="group relative -mx-4 grid gap-4 rounded-[8px] p-4 transition-all hover:bg-[var(--surface)] sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
                >
                  <button
                    type="button"
                    onClick={() => setActivePreviewCred(cred)}
                    aria-label={`Preview ${cred.title} certificate`}
                    className="group/thumb relative aspect-[1.42/1] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-white text-left sm:col-span-3 sm:mt-1"
                  >
                    <img
                      src={cred.mediaHref}
                      alt={`${cred.title} certificate preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover/thumb:scale-[1.03]"
                    />
                  </button>

                  <div className="flex min-w-0 flex-col justify-between gap-2.5 sm:col-span-5">
                    <div>
                      <div
                        className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-foreground)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        <span className="text-[var(--accent)]">{cred.year}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Award className="h-3 w-3 text-[var(--accent)]" />
                          {cred.credentialType}
                        </span>
                      </div>

                      <h3 className="mt-1 text-base font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                        {cred.title} · {cred.issuer}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {cred.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cred.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setActivePreviewCred(cred)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </button>

                      <a
                        href={cred.mediaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex min-h-[34px] items-center gap-1 rounded-[6px] px-2 py-1 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        <span>Open full</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-[var(--border)] pt-8">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                Core Technical Stack
              </h2>
              <div className="space-y-5">
                {coreCapabilities.map((cap) => (
                  <div key={cap.index} className="grid gap-2 sm:grid-cols-8 sm:gap-6">
                    <div className="sm:col-span-3">
                      <div
                        className="text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {cap.index} · {cap.focus}
                      </div>
                      <h3 className="mt-0.5 text-sm font-semibold text-[var(--foreground)]">
                        {cap.title}
                      </h3>
                      {cap.proofLink && (
                        <button
                          type="button"
                          onClick={() => navigate(cap.proofLink!.page, cap.proofLink!.slug)}
                          className="mt-1 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          {cap.proofLink.label}
                        </button>
                      )}
                    </div>
                    <div className="sm:col-span-5">
                      <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                        {cap.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cap.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-[4px] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 WRITING & OPEN SOURCE */}
          <section id="writing" className="mb-12 scroll-mt-16 lg:scroll-mt-20">
            <StickySectionHeading title="Writing" />

            <ol className="group/list space-y-2">
              {blogPosts.map((post) => (
                <li
                  key={post.slug}
                  className="group relative -mx-4 grid gap-2 rounded-[8px] p-4 transition-all hover:bg-[var(--surface)] sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
                >
                  <div
                    className="pt-0.5 text-xs text-[var(--muted-foreground)] sm:col-span-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {post.date}
                  </div>
                  <div className="sm:col-span-6">
                    <div
                      className="text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {post.category} · {post.readingTime}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {post.excerpt}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigate("blog", post.slug)}
                        className="inline-flex min-h-[36px] items-center rounded-[6px] bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
                      >
                        Read writeup
                      </button>
                      {post.proofHref && (
                        <a
                          href={post.proofHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>Full PDF Report</span>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}

              {competitions.map((comp) => (
                <li
                  key={comp.index}
                  className="group relative -mx-4 grid gap-2 rounded-[8px] p-4 transition-all hover:bg-[var(--surface)] sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
                >
                  <div
                    className="pt-0.5 text-xs text-[var(--muted-foreground)] sm:col-span-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {comp.year} · {comp.batch}
                  </div>
                  <div className="sm:col-span-6">
                    <h3 className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] sm:text-base">
                      {comp.name}
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {comp.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-xs leading-relaxed text-[var(--muted-foreground)] sm:text-sm">
                          <span className="mt-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-[var(--border)] pt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                  Public GitHub Repositories
                </h2>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{siteConfig.githubHandle}</span>
                </a>
              </div>
              <ol className="group/list grid gap-3 sm:grid-cols-2">
                {githubRepos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link group block rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-4 transition-all hover:border-[var(--border-strong)] lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-[var(--muted-foreground)] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </div>
                      <div
                        className="mt-1 text-[11px] text-[var(--accent)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {repo.stack}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                        {repo.summary}
                      </p>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <SharedFooter />
        </main>
      </div>

      {activePreviewCred && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          onClick={() => setActivePreviewCred(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="motion-swap w-full max-w-3xl overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--background)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5">
              <div className="min-w-0">
                <div
                  className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activePreviewCred.issuer} · {activePreviewCred.year}
                </div>
                <h3 id="cert-preview-title" className="truncate text-sm font-semibold text-[var(--foreground)] sm:text-base">
                  {activePreviewCred.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activePreviewCred.mediaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open full</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePreviewCred(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-white p-3 sm:p-5">
              <img
                src={activePreviewCred.mediaHref}
                alt={`${activePreviewCred.title} certificate`}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
