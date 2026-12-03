import { ExternalLink, FileText, Github, ShieldCheck } from "lucide-react";
import type { ProjectCaseStudy } from "../../types";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectCaseStudy;
  onOpen: (slug: string) => void;
}) {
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
      aria-label={`Open case study for ${project.title}`}
      className="group relative -mx-4 grid cursor-pointer gap-4 rounded-[8px] p-4 transition-all hover:bg-[var(--surface)] sm:grid-cols-8 sm:gap-6 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-[var(--border)] bg-[var(--surface)] sm:col-span-3 sm:mt-1">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className={
              project.imageFit === "contain"
                ? project.imageBg === "light"
                  ? "h-full w-full bg-white object-contain p-2"
                  : "h-full w-full bg-[#0E1116] object-contain p-3.5"
                : "h-full w-full object-cover"
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[var(--surface)] p-2.5">
            <div
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
              <span>Architecture</span>
            </div>
            <div className="space-y-1">
              {(project.visualSummary ?? project.architecture.slice(0, 2)).slice(0, 2).map((line) => (
                <div
                  key={line}
                  className="truncate rounded-[4px] border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-2.5 sm:col-span-5">
        <div>
          <h3 className="text-base font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>

          <div
            className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-foreground)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.role}</span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {project.blurb}
          </p>

          {project.demoNote && (
            <p className="mt-2 rounded-[4px] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-xs text-[var(--foreground)]">
              {project.demoNote}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.tags.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project.slug);
            }}
            className="inline-flex min-h-[34px] items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Case study
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-[6px] px-2 py-1 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/link inline-flex min-h-[34px] items-center gap-1 rounded-[6px] px-2 py-1 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              <span>Live</span>
            </a>
          )}

          {project.reportHref && (
            <a
              href={project.reportHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-[6px] px-2 py-1 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
