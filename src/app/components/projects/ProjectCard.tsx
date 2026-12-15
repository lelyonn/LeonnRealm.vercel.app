import { ExternalLink, FileText, Github, ShieldCheck } from "lucide-react";
import { projectCategoryLabels, uiCopy } from "../../data/portfolio";
import type { Language, ProjectCaseStudy } from "../../types";

export function ProjectCard({
  project,
  lang,
  onOpen,
}: {
  project: ProjectCaseStudy;
  lang: Language;
  onOpen: (slug: string) => void;
}) {
  const copy = uiCopy[lang];
  const title = project.title[lang];
  const role = project.role[lang];
  const blurb = project.blurb[lang];
  const visualSummary = project.visualSummary?.[lang];
  const architecture = project.architecture[lang];
  const demoNote = project.demoNote?.[lang];

  return (
    <article
      onClick={() => onOpen(project.slug)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project.slug);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${copy.caseStudy}: ${title}`}
      className="group relative grid cursor-pointer gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] sm:grid-cols-8 sm:gap-6 sm:p-5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface-subtle)] sm:col-span-3 sm:mt-1">
        {project.image ? (
          <img
            src={project.image}
            alt={title}
            loading="lazy"
            decoding="async"
            className={
              project.imageFit === "contain"
                ? project.imageBg === "light"
                  ? "h-full w-full bg-white object-contain p-2"
                  : "h-full w-full bg-[#111827] object-contain p-3.5"
                : "h-full w-full object-cover"
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[var(--surface-subtle)] p-2.5">
            <div
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
              <span>{copy.architectureBadge}</span>
            </div>
            <div className="space-y-1">
              {(visualSummary ?? architecture.slice(0, 2)).slice(0, 2).map((line) => (
                <div
                  key={line}
                  className="truncate rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] text-[var(--body-foreground)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-3 sm:col-span-5">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span
              className="rounded-[4px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-soft-text)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {projectCategoryLabels[project.category][lang]}
            </span>
            <span
              className="text-[11px] text-[var(--muted-foreground)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {project.year} · {role}
            </span>
          </div>

          <h3 className="text-base font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
            {title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--body-foreground)]">
            {blurb}
          </p>

          {demoNote && (
            <p className="mt-2.5 rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent-soft-text)]">
              {demoNote}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.tags.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--body-foreground)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project.slug);
            }}
            className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {copy.caseStudy}
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--body-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{copy.code}</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--body-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            >
              <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              <span>{copy.live}</span>
            </a>
          )}

          {project.reportHref && (
            <a
              href={project.reportHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--body-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{copy.pdf}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
