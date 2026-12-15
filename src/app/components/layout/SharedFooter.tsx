import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import type { Language } from "../../types";

export function SharedFooter({ lang }: { lang: Language }) {
  return (
    <footer className="mt-14 border-t border-[var(--border)] pt-8 pb-10">
      <div className="flex flex-col justify-between gap-4 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center">
        <div>
          <span className="font-semibold text-[var(--foreground)]">{siteConfig.name}</span>
          <span> · {siteConfig.location[lang]}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-medium text-[var(--body-foreground)]">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{siteConfig.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
