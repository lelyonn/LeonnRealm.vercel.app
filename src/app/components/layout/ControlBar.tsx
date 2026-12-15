import { Moon, Sun } from "lucide-react";
import type { Theme } from "../../hooks/useTheme";
import type { Language } from "../../types";

export function ControlBar({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  compactOnMobile = true,
}: {
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  compactOnMobile?: boolean;
}) {
  const themeLabel =
    theme === "dark"
      ? lang === "id"
        ? "Terang"
        : "Light"
      : lang === "id"
        ? "Gelap"
        : "Dark";

  const themeAria =
    theme === "dark"
      ? lang === "id"
        ? "Ganti ke mode terang"
        : "Switch to light mode"
      : lang === "id"
        ? "Ganti ke mode gelap"
        : "Switch to dark mode";

  return (
    <div className="inline-flex flex-shrink-0 items-center gap-2">
      <div
        role="group"
        aria-label={lang === "id" ? "Pilih bahasa" : "Select language"}
        className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-0.5 shadow-[var(--card-shadow)]"
      >
        {(["id", "en"] as const).map((code) => {
          const active = lang === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              aria-pressed={active}
              className={
                "min-h-[38px] min-w-[38px] rounded-[6px] px-2.5 text-xs font-semibold uppercase tracking-wide transition-colors " +
                (active
                  ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]")
              }
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {code}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={themeAria}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] sm:px-3"
      >
        {theme === "dark" ? (
          <Sun className="h-4 w-4 text-[var(--accent)] sm:h-3.5 sm:w-3.5" />
        ) : (
          <Moon className="h-4 w-4 text-[var(--accent)] sm:h-3.5 sm:w-3.5" />
        )}
        <span className={compactOnMobile ? "hidden sm:inline" : ""}>{themeLabel}</span>
      </button>
    </div>
  );
}
