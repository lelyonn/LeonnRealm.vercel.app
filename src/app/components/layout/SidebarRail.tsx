import { useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Mail, Moon, Sun } from "lucide-react";
import portraitPhoto from "@/imports/fotoleon.webp";
import { siteConfig } from "../../data/portfolio";
import type { Theme } from "../../hooks/useTheme";

export type HubSectionId = "about" | "projects" | "credentials" | "writing";

export const hubSections: { id: HubSectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials & Stack" },
  { id: "writing", label: "Writing" },
];

export function SidebarRail({
  activeSection,
  onJump,
  theme,
  onToggleTheme,
}: {
  activeSection: HubSectionId;
  onJump: (id: HubSectionId) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-20">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={portraitPhoto}
              alt={siteConfig.name}
              className="h-14 w-14 flex-shrink-0 rounded-[10px] border border-[var(--border)] object-cover object-top sm:h-16 sm:w-16"
            />
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-4xl">
                {siteConfig.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[var(--accent)] sm:text-base">
                {siteConfig.roleTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[44px] min-w-[44px] flex-shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)] lg:hidden"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--accent)]" /> : <Moon className="h-4 w-4 text-[var(--accent)]" />}
          </button>
        </div>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--muted-foreground)]">
          Building full-stack web applications with Laravel, React, Next.js, and PostgreSQL, backed by Hybrid Mini SOC operations and grey-box penetration testing.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>{siteConfig.availability}</span>
        </div>

        <nav aria-label="In-page jump links" className="hidden lg:mt-12 lg:block">
          <ul className="w-max space-y-1">
            {hubSections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onJump(section.id);
                    }}
                    className="group flex items-center py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className={
                        "mr-4 h-px transition-all " +
                        (isActive
                          ? "w-16 bg-[var(--accent)]"
                          : "w-8 bg-[var(--border-strong)] group-hover:w-16 group-hover:bg-[var(--accent)]")
                      }
                    />
                    <span
                      className={
                        "text-xs font-semibold uppercase tracking-[0.12em] transition-colors " +
                        (isActive
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]")
                      }
                    >
                      {section.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Email copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Copy email</span>
            </>
          )}
        </button>

        {siteConfig.resumeAvailable && (
          <a
            href={siteConfig.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>CV (PDF)</span>
          </a>
        )}

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="hidden min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] px-3 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] lg:inline-flex"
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

        <div className="flex w-full items-center gap-5 pt-2 text-xs text-[var(--muted-foreground)]">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--foreground)]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--foreground)]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--foreground)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </header>
  );
}
