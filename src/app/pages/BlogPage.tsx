import { ArrowLeft, FileText } from "lucide-react";
import { blogPosts, uiCopy } from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";
import type { Language } from "../types";
import { MarkdownRenderer } from "../components/blog/MarkdownRenderer";
import { ControlBar } from "../components/layout/ControlBar";
import { SharedFooter } from "../components/layout/SharedFooter";

export function BlogPage({
  slug,
  onBack,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  slug: string;
  onBack: () => void;
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];
  const copy = uiCopy[lang];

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
          <span className="font-semibold text-[var(--accent)]">{post.category}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readingTime[lang]}</span>
          {post.eventBadge && (
            <>
              <span>·</span>
              <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--body-foreground)]">
                {post.eventBadge[lang]}
              </span>
            </>
          )}
        </div>

        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-3xl md:text-4xl">
          {post.title[lang]}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--body-foreground)]">
          {post.excerpt[lang]}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--body-foreground)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t}
            </span>
          ))}
        </div>

        {post.proofHref && (
          <a
            href={post.proofHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
          >
            <FileText className="h-4 w-4 text-[var(--accent)]" />
            <span>{copy.fullPdfReport}</span>
          </a>
        )}

        <article className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] sm:p-7">
          {post.content && <MarkdownRenderer content={post.content[lang]} />}
        </article>

        <SharedFooter lang={lang} />
      </main>
    </div>
  );
}
