import { ArrowLeft, ExternalLink, FileText, Github, Moon, ShieldAlert, Sun } from "lucide-react";
import type { Theme } from "../../hooks/useTheme";
import type { ProjectCaseStudy } from "../../types";
import { SharedFooter } from "../layout/SharedFooter";

export function ProjectDetailView({
  project,
  onBack,
  theme,
  onToggleTheme,
}: {
  project: ProjectCaseStudy;
  onBack: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  return (
    <div className="min-h-screen text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[860px] items-center justify-between px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to portfolio</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="motion-swap mx-auto max-w-[860px] px-5 py-10 sm:px-8 md:py-14">
        <div
          className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-[var(--muted-foreground)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="text-[var(--accent)]">{project.n}</span>
          <span>·</span>
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.role}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] md:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
          {project.blurb}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--foreground)]"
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Open Live Application</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <Github className="h-4 w-4" />
              <span>View Source on GitHub</span>
            </a>
          )}
          {project.reportHref && (
            <a
              href={project.reportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <FileText className="h-4 w-4 text-[var(--accent)]" />
              <span>Read PDF Report</span>
            </a>
          )}
        </div>

        {project.demoNote && (
          <div className="mt-5 rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)]">
            <strong>Demo Access:</strong> {project.demoNote}
          </div>
        )}

        {!project.reportHref && project.reportNote && (
          <div className="mt-5 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted-foreground)]">
            <strong>Documentation Status:</strong> {project.reportNote}
          </div>
        )}

        {project.image && (
          <div className="mt-8 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
            <img
              src={project.image}
              alt={project.title}
              className={
                project.imageFit === "contain"
                  ? project.imageBg === "light"
                    ? "max-h-[540px] w-full bg-white object-contain p-3 sm:p-5"
                    : "max-h-[340px] w-full bg-[#0E1116] object-contain p-8"
                  : "max-h-[420px] w-full object-cover"
              }
            />
          </div>
        )}

        <div className="mt-8 space-y-5">
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
            <h2
              className="text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              01 · Problem &amp; Context
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--foreground)] md:text-base">
              {project.problem}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
              <h2
                className="text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                02 · System Architecture &amp; Flow
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.architecture.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
              <h2
                className="flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>03 · Security &amp; Hardening</span>
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.securityHighlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] p-5 md:p-6">
              <h2
                className="text-xs uppercase tracking-[0.16em] text-[var(--muted-foreground)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                04 · Engineering Trade-offs
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.tradeoffs.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    <span className="mt-2 inline-block h-1 w-2.5 flex-shrink-0 bg-[var(--border-strong)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
              <h2
                className="text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                05 · Verified Outcomes
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[var(--foreground)]">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {project.benchmarks && project.benchmarks.length > 0 && (
          <div className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
            <h2
              className="mb-4 text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              06 · Verified Resource Benchmarks (&lt; 4 GB RAM/Node)
            </h2>
            <div className="overflow-x-auto rounded-[6px] border border-[var(--border)]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead
                  className="border-b border-[var(--border)] bg-[var(--background)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <tr>
                    <th className="px-3 py-2.5">Node</th>
                    <th className="px-3 py-2.5">Service</th>
                    <th className="px-3 py-2.5">Role</th>
                    <th className="px-3 py-2.5">CPU</th>
                    <th className="px-3 py-2.5">Memory / Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                  {project.benchmarks.map((row) => (
                    <tr key={`${row.node}-${row.service}`} className="hover:bg-[var(--surface)]">
                      <td className="px-3 py-2 text-[var(--muted-foreground)]">{row.node}</td>
                      <td className="px-3 py-2 font-medium text-[var(--foreground)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.service}
                      </td>
                      <td className="px-3 py-2 text-[var(--muted-foreground)]">{row.role}</td>
                      <td className="px-3 py-2 text-[var(--foreground)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.cpu}
                      </td>
                      <td className="px-3 py-2 text-[var(--accent)]" style={{ fontFamily: "var(--font-mono)" }}>
                        {row.memory}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {project.modules && project.modules.length > 0 && (
          <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
            <h2
              className="mb-4 text-xs uppercase tracking-[0.16em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              07 · Academic Practicum Blueprint (5 Modules)
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-[6px] border border-[var(--border)] bg-[var(--background)]">
              {project.modules.map((mod) => (
                <div key={mod.module} className="grid gap-2 p-3.5 sm:grid-cols-[100px_1fr] sm:gap-4">
                  <div
                    className="text-xs font-semibold text-[var(--accent)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {mod.module}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--foreground)]">{mod.topic}</div>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">{mod.activity}</p>
                    <p className="mt-1 text-xs text-[var(--foreground)]">
                      <span className="text-[var(--muted-foreground)]">Output:</span> {mod.verification}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <SharedFooter />
      </main>
    </div>
  );
}
