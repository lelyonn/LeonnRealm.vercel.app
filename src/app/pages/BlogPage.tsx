import { ArrowLeft, FileText, Moon, Sun } from "lucide-react";
import { blogPosts } from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";
import { MarkdownRenderer } from "../components/blog/MarkdownRenderer";
import { SharedFooter } from "../components/layout/SharedFooter";

export function BlogPage({
  slug,
  onBack,
  theme,
  onToggleTheme,
}: {
  slug: string;
  onBack: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];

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
          <span className="text-[var(--accent)]">{post.category}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
          {post.eventBadge && (
            <>
              <span>·</span>
              <span className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--foreground)]">
                {post.eventBadge}
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] md:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--foreground)]"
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
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
          >
            <FileText className="h-4 w-4" />
            <span>Read Full PDF Report</span>
          </a>
        )}

        <div className="mt-8 border-t border-[var(--border)] pt-6">
          {post.content ? (
            <MarkdownRenderer content={post.content} />
          ) : (
            <p className="py-12 text-center text-sm text-[var(--muted-foreground)]">
              Writeup content is being finalized.
            </p>
          )}
        </div>

        <SharedFooter />
      </main>
    </div>
  );
}
