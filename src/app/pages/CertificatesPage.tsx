import { useState } from "react";
import { ArrowLeft, Award, ExternalLink, Eye } from "lucide-react";
import {
  credentialCategoryLabels,
  credentials,
  uiCopy,
} from "../data/portfolio";
import type { Theme } from "../hooks/useTheme";
import type { Credential, CredentialCategory, Language } from "../types";
import { CertificateLightbox } from "../components/layout/CertificateLightbox";
import { ControlBar } from "../components/layout/ControlBar";
import { SharedFooter } from "../components/layout/SharedFooter";

const credentialCategories: ("All" | CredentialCategory)[] = [
  "All",
  "Cloud & Systems",
  "Networking & Security",
  "Data & Fundamentals",
];

export function CertificatesPage({
  onBack,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  onBack: () => void;
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState<"All" | CredentialCategory>("All");
  const [activePreviewCred, setActivePreviewCred] = useState<Credential | null>(null);
  const copy = uiCopy[lang];

  const filteredCredentials =
    activeCategory === "All"
      ? credentials
      : credentials.filter((c) => c.category === activeCategory);

  return (
    <div className="min-h-screen text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[960px] items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] sm:px-3.5"
          >
            <ArrowLeft className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="sm:hidden">{copy.backShort}</span>
            <span className="hidden sm:inline">{copy.backToCredentials}</span>
          </button>

          <ControlBar
            lang={lang}
            onChangeLang={onChangeLang}
            theme={theme}
            onToggleTheme={onToggleTheme}
          />
        </div>
      </header>

      <main className="motion-swap mx-auto max-w-[960px] px-4 py-7 sm:px-8 sm:py-10 md:py-14">
        <div className="mb-8">
          <div
            className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {copy.nav.credentials} · {credentials.length}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-3xl md:text-4xl">
            {copy.certificatesPageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--body-foreground)] sm:text-base">
            {copy.certificatesPageSubtitle}
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={copy.filterCredentialsAria}>
          {credentialCategories.map((category) => {
            const count =
              category === "All"
                ? credentials.length
                : credentials.filter((c) => c.category === category).length;
            const active = activeCategory === category;
            const label =
              category === "All" ? copy.all : credentialCategoryLabels[category][lang];

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  "min-h-[44px] rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors " +
                  (active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--body-foreground)] shadow-[var(--card-shadow)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]")
                }
              >
                {label} ({count})
              </button>
            );
          })}
        </div>

        {filteredCredentials.length === 0 ? (
          <div className="rounded-[10px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <p className="text-sm text-[var(--body-foreground)]">{copy.noCertificatesMatch}</p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-3 min-h-[44px] rounded-[8px] border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--foreground)]"
            >
              {copy.resetFilter}
            </button>
          </div>
        ) : (
          <ol key={activeCategory} className="motion-swap grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {filteredCredentials.map((cred) => (
              <li
                key={cred.index}
                className="group flex flex-col justify-between gap-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)] sm:p-5"
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setActivePreviewCred(cred)}
                    aria-label={`${copy.preview} ${cred.title}`}
                    className="group/thumb relative aspect-[1.42/1] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-white text-left"
                  >
                    <img
                      src={cred.mediaHref}
                      alt={`${cred.title} certificate preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover/thumb:scale-[1.03]"
                    />
                  </button>

                  <div>
                    <div
                      className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-foreground)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      <span className="font-semibold text-[var(--accent)]">{cred.year}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Award className="h-3 w-3 text-[var(--accent)]" />
                        {cred.credentialType[lang]}
                      </span>
                    </div>

                    <h2 className="mt-1 text-base font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                      {cred.title} · {cred.issuer}
                    </h2>

                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--body-foreground)]">
                      {cred.description[lang]}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {cred.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-soft-text)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setActivePreviewCred(cred)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--background)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{copy.preview}</span>
                    </button>

                    <a
                      href={cred.mediaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium text-[var(--body-foreground)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      <span>{copy.openFull}</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}

        <SharedFooter lang={lang} />
      </main>

      <CertificateLightbox
        credential={activePreviewCred}
        lang={lang}
        onClose={() => setActivePreviewCred(null)}
      />
    </div>
  );
}
