import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../../data/portfolio";

export function SharedFooter() {
  return (
    <footer className="mt-14 border-t border-[var(--border)] pt-8 pb-10">
      <div className="flex flex-col justify-between gap-4 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center">
        <div>
          <span className="font-medium text-[var(--foreground)]">{siteConfig.name}</span>
          <span> · {siteConfig.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{siteConfig.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
