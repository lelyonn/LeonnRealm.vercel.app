import { useEffect, useState } from "react";
import { ArrowRight, Award, ExternalLink, Eye, FileText, Github } from "lucide-react";
import {
  blogPosts,
  coreCapabilities,
  credentials,
  githubRepos,
  leadershipSummary,
  projectCategories,
  projectCategoryLabels,
  projects,
  proofMetrics,
  siteConfig,
  uiCopy,
} from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";
import type { Credential, Language, Page, ProjectCategory } from "../types";
import { CertificateLightbox } from "../components/layout/CertificateLightbox";
import { SharedFooter } from "../components/layout/SharedFooter";
import { hubSectionIds, SidebarRail, type HubSectionId } from "../components/layout/SidebarRail";
import { ProjectCard } from "../components/projects/ProjectCard";

function StickySectionHeading({ title }: { title: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 border-b border-[var(--border)] bg-[var(--background)]/95 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] backdrop-blur-sm md:-mx-12 md:px-12 lg:sr-only">
      {title}
    </div>
  );
}

export function HomePage({
  navigate,
  initialSection,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  navigate: (to: Page, slug?: string | null, anchorId?: string) => void;
  initialSection?: HubSectionId;
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [activeSection, setActiveSection] = useState<HubSectionId>(initialSection ?? "about");
  const [activeProjectCategory, setActiveProjectCategory] = useState<"All" | ProjectCategory>("All");
  const [activePreviewCred, setActivePreviewCred] = useState<Credential | null>(null);
  const copy = uiCopy[lang];

  const filteredProjects =
    activeProjectCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeProjectCategory);

  const highlightedCredentials = credentials.filter((c) => c.featured);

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
    const elements = hubSectionIds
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
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-10 md:px-12 md:py-14 lg:flex lg:justify-between lg:gap-12 lg:px-16 lg:py-0">
        <SidebarRail
          activeSection={activeSection}
          onJump={jumpToSection}
          lang={lang}
          onChangeLang={onChangeLang}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        <main className="min-w-0 pt-12 lg:w-[56%] lg:py-16">
          {/* 01 ABOUT */}
          <section id="about" className="mb-16 scroll-mt-16 lg:mb-20 lg:scroll-mt-20">
            <StickySectionHeading title={copy.nav.about} />

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] sm:p-6">
              <div className="space-y-4 text-sm leading-relaxed text-[var(--body-foreground)] sm:text-[15px]">
                {siteConfig.aboutParagraphs[lang].map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-5 border-y border-[var(--border)] py-5 sm:grid-cols-2">
                {proofMetrics.map((metric) => (
                  <div key={metric.label.en} className="rounded-[8px] bg-[var(--surface-subtle)] p-3.5">
                    <div
                      className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {metric.label[lang]}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                      {metric.value[lang]}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--body-foreground)]">
                      {metric.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                  {leadershipSummary.title[lang]}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {leadershipSummary.points[lang].map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 02 PROJECTS */}
          <section id="projects" className="mb-16 scroll-mt-16 lg:mb-20 lg:scroll-mt-20">
            <StickySectionHeading title={copy.nav.projects} />

            <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={copy.filterProjectsAria}>
              {(["All", ...projectCategories] as const).map((category) => {
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const active = activeProjectCategory === category;
                const label =
                  category === "All" ? copy.all : projectCategoryLabels[category][lang];

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveProjectCategory(category)}
                    className={
                      "min-h-[44px] rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors " +
                      (active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--body-foreground)] shadow-[var(--card-shadow)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]")
                    }
                  >
                    {label} ({count})
                  </button>
                );
              })}
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                <p className="text-sm text-[var(--body-foreground)]">
                  {copy.noProjectsMatch}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveProjectCategory("All")}
                  className="mt-3 min-h-[44px] rounded-[8px] border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]"
                >
                  {copy.resetFilter}
                </button>
              </div>
            ) : (
              <ol key={activeProjectCategory} className="motion-swap space-y-4">
                {filteredProjects.map((project) => (
                  <li key={project.slug}>
                    <ProjectCard
                      project={project}
                      lang={lang}
                      onOpen={(slug) => navigate("projects", slug)}
                    />
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* 03 CREDENTIALS & STACK */}
          <section id="credentials" className="mb-16 scroll-mt-16 lg:mb-20 lg:scroll-mt-20">
            <StickySectionHeading title={copy.nav.credentials} />

            <p className="mb-5 text-sm leading-relaxed text-[var(--body-foreground)]">
              {copy.credentialsSubtitle}
            </p>

            <ol className="space-y-4">
              {highlightedCredentials.map((cred) => (
                <li
                  key={cred.index}
                  className="group grid gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] sm:grid-cols-8 sm:gap-6 sm:p-5"
                >
                  <button
                    type="button"
                    onClick={() => setActivePreviewCred(cred)}
                    aria-label={`${copy.preview} ${cred.title}`}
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
                        <span className="font-semibold text-[var(--accent)]">{cred.year}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Award className="h-3 w-3 text-[var(--accent)]" />
                          {cred.credentialType[lang]}
                        </span>
                      </div>

                      <h3 className="mt-1 text-base font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                        {cred.title} · {cred.issuer}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                        {cred.description[lang]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cred.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-soft-text)]"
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
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{copy.preview}</span>
                      </button>

                      <a
                        href={cred.mediaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--body-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        <span>{copy.openFull}</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => navigate("certificates")}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] shadow-[var(--card-shadow)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>
                  {copy.seeAllCertificates} ({credentials.length})
                </span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="mt-10 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] sm:p-6">
              <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                {copy.coreTechnicalStack}
              </h2>
              <div className="space-y-6">
                {coreCapabilities.map((cap) => (
                  <div key={cap.index} className="grid gap-2 border-b border-[var(--border)] pb-5 last:border-b-0 last:pb-0 sm:grid-cols-8 sm:gap-6">
                    <div className="sm:col-span-3">
                      <div
                        className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {cap.index} · {cap.focus[lang]}
                      </div>
                      <h3 className="mt-0.5 text-sm font-semibold text-[var(--foreground)]">
                        {cap.title[lang]}
                      </h3>
                      {cap.proofLink && (
                        <button
                          type="button"
                          onClick={() => navigate(cap.proofLink!.page, cap.proofLink!.slug)}
                          className="mt-1.5 inline-flex min-h-[36px] items-center text-xs font-semibold text-[var(--accent)] hover:underline"
                        >
                          {cap.proofLink.label[lang]}
                        </button>
                      )}
                    </div>
                    <div className="sm:col-span-5">
                      <p className="text-sm leading-relaxed text-[var(--body-foreground)]">
                        {cap.description[lang]}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {cap.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-[4px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-soft-text)]"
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
            <StickySectionHeading title={copy.nav.writing} />

            <ol className="space-y-4">
              {blogPosts.map((post) => (
                <li
                  key={post.slug}
                  className="group grid gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] sm:grid-cols-8 sm:gap-6 sm:p-5"
                >
                  <div
                    className="pt-0.5 text-xs font-medium text-[var(--muted-foreground)] sm:col-span-2"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {post.date}
                  </div>
                  <div className="sm:col-span-6">
                    <div
                      className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      <span>{post.category} · {post.readingTime[lang]}</span>
                      {post.eventBadge && (
                        <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[10px] font-medium normal-case tracking-normal text-[var(--body-foreground)]">
                          {post.eventBadge[lang]}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]">
                      {post.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                      {post.excerpt[lang]}
                    </p>
                    <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigate("blog", post.slug)}
                        className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        {copy.readWriteup}
                      </button>
                      {post.proofHref && (
                        <a
                          href={post.proofHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span>{copy.fullPdfReport}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-[var(--border)] pt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                  {copy.publicGithubRepos}
                </h2>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{siteConfig.githubHandle}</span>
                </a>
              </div>
              <ol className="grid gap-3.5 sm:grid-cols-2">
                {githubRepos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link group block h-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-[var(--muted-foreground)] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </div>
                      <div
                        className="mt-1 text-[11px] font-medium text-[var(--accent)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {repo.stack}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--body-foreground)]">
                        {repo.summary[lang]}
                      </p>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <SharedFooter lang={lang} />
        </main>
      </div>

      <CertificateLightbox
        credential={activePreviewCred}
        lang={lang}
        onClose={() => setActivePreviewCred(null)}
      />
    </div>
  );
}
