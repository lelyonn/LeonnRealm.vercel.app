import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, FileText, Github, Lock, ShieldAlert, X } from "lucide-react";
import { projectCategoryLabels, uiCopy } from "../../data/portfolio";
import type { Theme } from "../../hooks/useTheme";
import type { Language, ProjectCaseStudy } from "../../types";
import { ControlBar } from "../layout/ControlBar";
import { SharedFooter } from "../layout/SharedFooter";

export function ProjectDetailView({
  project,
  onBack,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  project: ProjectCaseStudy;
  onBack: () => void;
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const copy = uiCopy[lang];
  const title = project.title[lang];
  const role = project.role[lang];
  const blurb = project.blurb[lang];
  const problem = project.problem[lang];
  const architecture = project.architecture[lang];
  const securityHighlights = project.securityHighlights[lang];
  const tradeoffs = project.tradeoffs[lang];
  const outcomes = project.outcomes[lang];
  const demoNote = project.demoNote?.[lang];
  const reportNote = project.reportNote?.[lang];
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);

  const galleryItems = project.gallery ?? [];
  const activeShot = activeShotIndex !== null ? galleryItems[activeShotIndex] ?? null : null;

  useEffect(() => {
    setActiveShotIndex(null);
  }, [project.slug]);

  useEffect(() => {
    if (activeShotIndex === null || galleryItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveShotIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      } else if (e.key === "ArrowRight") {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeShotIndex, galleryItems.length]);

  let nextSectionNumber = 6;
  const formatSectionTitle = (title: string) => {
    const num = String(nextSectionNumber).padStart(2, "0");
    nextSectionNumber += 1;
    return `${num} · ${title}`;
  };

  const stackLayersTitle =
    project.stackLayers && project.stackLayers.length > 0
      ? formatSectionTitle(copy.caseStudySections.stackLayers)
      : null;
  const verificationMetricsTitle =
    project.verificationMetrics && project.verificationMetrics.length > 0
      ? formatSectionTitle(copy.caseStudySections.verificationMetrics)
      : null;
  const galleryTitle =
    galleryItems.length > 0 ? formatSectionTitle(copy.caseStudySections.gallery) : null;
  const benchmarksTitle =
    project.benchmarks && project.benchmarks.length > 0
      ? formatSectionTitle(copy.caseStudySections.benchmarks)
      : null;
  const modulesTitle =
    project.modules && project.modules.length > 0
      ? formatSectionTitle(copy.caseStudySections.modules)
      : null;

  return (
    <div className="min-h-screen text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[860px] items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] sm:px-3.5"
          >
            <ArrowLeft className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="sm:hidden">{copy.backShort}</span>
            <span className="hidden sm:inline">{copy.backToPortfolio}</span>
          </button>

          <ControlBar
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>
      </header>

      <main className="motion-swap mx-auto max-w-[860px] px-4 py-7 sm:px-8 sm:py-10 md:py-14">
        <div
          className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-[var(--muted-foreground)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="font-semibold text-[var(--accent)]">{project.n}</span>
          <span>·</span>
          <span>{projectCategoryLabels[project.category][lang]}</span>
          <span>·</span>
          <span>{role}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-3xl md:text-4xl">
          {title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--body-foreground)]">
          {blurb}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--body-foreground)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{copy.openLiveApp}</span>
            </a>
          )}
          {project.apiUrl && (
            <a
              href={project.apiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <ExternalLink className="h-4 w-4 text-[var(--accent)]" />
              <span>{copy.apiProduction}</span>
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <Github className="h-4 w-4" />
              <span>{copy.viewSourceGithub}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--muted-foreground)]">
              <Lock className="h-3.5 w-3.5" />
              <span>{copy.privateRepoNote}</span>
            </span>
          )}
          {project.reportHref && (
            <a
              href={project.reportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <FileText className="h-4 w-4 text-[var(--accent)]" />
              <span>{copy.readPdfReport}</span>
            </a>
          )}
        </div>

        {demoNote && (
          <div className="mt-5 rounded-[10px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent-soft-text)]">
            <strong>{copy.demoAccessLabel}</strong> {demoNote}
          </div>
        )}

        {!project.reportHref && reportNote && (
          <div className="mt-5 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--body-foreground)]">
            <strong>{copy.docStatusLabel}</strong> {reportNote}
          </div>
        )}

        {project.image && (
          <div className="mt-8 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--card-shadow)]">
            <img
              src={project.image}
              alt={title}
              className={
                project.imageFit === "contain"
                  ? project.imageBg === "light"
                    ? "max-h-[540px] w-full bg-white object-contain p-3 sm:p-5"
                    : "max-h-[340px] w-full bg-[#111827] object-contain p-8"
                  : "max-h-[420px] w-full object-cover"
              }
            />
          </div>
        )}

        <div className="mt-8 space-y-5">
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {copy.caseStudySections.problem}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--body-foreground)] md:text-base">
              {problem}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {copy.caseStudySections.architecture}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {architecture.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
              <h2
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>{copy.caseStudySections.security}</span>
              </h2>
              <ul className="mt-3 space-y-2.5">
                {securityHighlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {copy.caseStudySections.tradeoffs}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {tradeoffs.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                    <span className="mt-2 inline-block h-1 w-2.5 flex-shrink-0 bg-[var(--border-strong)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
              <h2
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {copy.caseStudySections.outcomes}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {outcomes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {stackLayersTitle && project.stackLayers && (
          <div className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {stackLayersTitle}
            </h2>
            <div className="overflow-x-auto rounded-[6px] border border-[var(--border)]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead
                  className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <tr>
                    <th className="px-3 py-2.5">{copy.stackTableHeaders.layer}</th>
                    <th className="px-3 py-2.5">{copy.stackTableHeaders.tech}</th>
                    <th className="px-3 py-2.5">{copy.stackTableHeaders.host}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
                  {project.stackLayers.map((row) => (
                    <tr key={row.layer.en} className="hover:bg-[var(--surface-hover)]">
                      <td className="px-3 py-2.5 font-medium text-[var(--foreground)]">{row.layer[lang]}</td>
                      <td className="px-3 py-2.5 text-[var(--body-foreground)]">{row.tech}</td>
                      <td className="px-3 py-2.5 font-medium text-[var(--accent)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.host}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {verificationMetricsTitle && project.verificationMetrics && (
          <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {verificationMetricsTitle}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.verificationMetrics.map((item) => (
                <div
                  key={item.metric.en}
                  className="rounded-[8px] border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5"
                >
                  <div
                    className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {item.metric[lang]}
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    {item.result[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {galleryTitle && galleryItems.length > 0 && (
          <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {galleryTitle}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {galleryItems.map((shot, idx) => (
                <figure
                  key={shot.caption.en}
                  className="group overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--surface-subtle)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    aria-label={shot.caption[lang]}
                    className="block w-full overflow-hidden text-left"
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption[lang]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="border-t border-[var(--border)] px-3 py-2 text-xs leading-relaxed text-[var(--body-foreground)]">
                    {shot.caption[lang]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {benchmarksTitle && project.benchmarks && (
          <div className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {benchmarksTitle}
            </h2>
            <div className="overflow-x-auto rounded-[6px] border border-[var(--border)]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead
                  className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <tr>
                    <th className="px-3 py-2.5">{copy.tableHeaders.node}</th>
                    <th className="px-3 py-2.5">{copy.tableHeaders.service}</th>
                    <th className="px-3 py-2.5">{copy.tableHeaders.role}</th>
                    <th className="px-3 py-2.5">{copy.tableHeaders.cpu}</th>
                    <th className="px-3 py-2.5">{copy.tableHeaders.memory}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
                  {project.benchmarks.map((row) => (
                    <tr key={`${row.node}-${row.service}`} className="hover:bg-[var(--surface-hover)]">
                      <td className="px-3 py-2 text-[var(--body-foreground)]">{row.node}</td>
                      <td className="px-3 py-2 font-medium text-[var(--foreground)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.service}
                      </td>
                      <td className="px-3 py-2 text-[var(--body-foreground)]">{row.role[lang]}</td>
                      <td className="px-3 py-2 text-[var(--foreground)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.cpu}
                      </td>
                      <td className="px-3 py-2 font-medium text-[var(--accent)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.memory}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {modulesTitle && project.modules && (
          <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] md:p-6">
            <h2
              className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {modulesTitle}
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-[6px] border border-[var(--border)] bg-[var(--surface-subtle)]">
              {project.modules.map((mod) => (
                <div key={mod.module} className="grid gap-2 p-3.5 sm:grid-cols-[100px_1fr] sm:gap-4">
                  <div
                    className="text-xs font-semibold text-[var(--accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {mod.module}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--foreground)]">{mod.topic[lang]}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--body-foreground)]">{mod.activity[lang]}</p>
                    <p className="mt-1 text-xs font-medium text-[var(--foreground)]">
                      <span className="text-[var(--muted-foreground)]">Verify: </span>
                      {mod.verification[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <SharedFooter lang={lang} />
      </main>

      {activeShot && activeShotIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.caption[lang]}
          onClick={() => setActiveShotIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="motion-swap w-full max-w-4xl overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <div
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {activeShotIndex + 1} / {galleryItems.length} · {title}
                </div>
                <p className="truncate text-xs font-medium text-[var(--foreground)] sm:text-sm">
                  {activeShot.caption[lang]}
                </p>
              </div>

              <div className="flex flex-shrink-0 items-center gap-1.5">
                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveShotIndex(
                          (activeShotIndex - 1 + galleryItems.length) % galleryItems.length
                        )
                      }
                      aria-label={copy.prevImage}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveShotIndex((activeShotIndex + 1) % galleryItems.length)
                      }
                      aria-label={copy.nextImage}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveShotIndex(null)}
                  aria-label={copy.closeGallery}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#0F172A] p-2 sm:p-4">
              <img
                src={activeShot.src}
                alt={activeShot.caption[lang]}
                className="max-h-[76vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
