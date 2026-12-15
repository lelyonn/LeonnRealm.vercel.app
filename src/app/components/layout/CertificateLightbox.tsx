import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import { uiCopy } from "../../data/portfolio";
import type { Credential, Language } from "../../types";

export function CertificateLightbox({
  credential,
  lang,
  onClose,
}: {
  credential: Credential | null;
  lang: Language;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!credential) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [credential, onClose]);

  if (!credential) return null;

  const copy = uiCopy[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-preview-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="motion-swap w-full max-w-3xl overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5">
          <div className="min-w-0">
            <div
              className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {credential.issuer} · {credential.year}
            </div>
            <h3 id="cert-preview-title" className="truncate text-sm font-semibold text-[var(--foreground)] sm:text-base">
              {credential.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={credential.mediaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] px-3 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.openFull}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closePreview}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="bg-white p-3 sm:p-5">
          <img
            src={credential.mediaHref}
            alt={`${credential.title} certificate`}
            className="max-h-[75vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
