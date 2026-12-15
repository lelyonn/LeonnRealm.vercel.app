import { useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import profileAvatar from "../../../imports/avatar-leon.webp";
import { siteConfig, uiCopy } from "../../data/portfolio";
import type { Theme } from "../../hooks/useTheme";
import type { Language } from "../../types";
import { ControlBar } from "./ControlBar";

export type HubSectionId = "about" | "projects" | "credentials" | "writing";

export const hubSectionIds: HubSectionId[] = [
  "about",
  "projects",
  "credentials",
  "writing",
];

export function SidebarRail({
  activeSection,
  onJump,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  activeSection: HubSectionId;
  onJump: (id: HubSectionId) => void;
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const copy = uiCopy[lang];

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
    <header className="md:grid md:grid-cols-12 md:items-start md:gap-8 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-16">
      <div className="md:col-span-7">
        <div className="mb-4 flex justify-end md:hidden">
          <ControlBar
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)] ring-2 ring-[var(--accent-soft)] shadow-[var(--card-shadow)] sm:h-20 sm:w-20">
            <img
              src={profileAvatar}
              alt={siteConfig.name}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-3xl xl:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="mt-1 text-xs font-semibold text-[var(--accent)] sm:text-base">
              {siteConfig.roleTitle[lang]}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-none text-sm leading-relaxed text-[var(--body-foreground)] sm:text-[15px] lg:max-w-md">
          {siteConfig.sidebarBio[lang]}
        </p>

        <nav aria-label="In-page jump links" className="hidden lg:mt-10 lg:block">
          <ul className="w-max space-y-1">
            {hubSectionIds.map((id) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onJump(id);
                    }}
                    className="group flex items-center py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className={
                        "mr-4 h-0.5 transition-all " +
                        (isActive
                          ? "w-14 bg-[var(--accent)]"
                          : "w-7 bg-[var(--border-strong)] group-hover:w-14 group-hover:bg-[var(--accent)]")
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
                      {copy.nav[id]}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-5 space-y-3 md:col-span-5 md:mt-0 md:flex md:flex-col md:items-end lg:mt-0 lg:block">
        <div className="hidden md:block lg:hidden">
          <ControlBar
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 md:justify-end lg:justify-start">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--status)]" />
                <span>{copy.emailCopied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{copy.copyEmail}</span>
              </>
            )}
          </button>

          {siteConfig.resumeAvailable ? (
            <a
              href={siteConfig.resumeHref}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-foreground)] shadow-[var(--card-shadow)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{copy.downloadCv}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--muted-foreground)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{copy.downloadCv}</span>
              <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)]">
                {copy.comingSoon}
              </span>
            </button>
          )}
        </div>

        <div className="hidden lg:block">
          <ControlBar
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[var(--body-foreground)] md:justify-end lg:justify-start">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-[var(--accent)]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-1 transition-colors hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </header>
  );
}
