import { Moon, Sun } from "lucide-react";
import type { Theme } from "../../hooks/useTheme";
import type { Language } from "../../types";

export function ControlBar({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: {
  lang: Language;
  onChangeLang: (next: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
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
    <div className="inline-flex items-center gap-2">
      <div
        role="group"
        aria-label={lang === "id" ? "Pilih bahasa" : "Select language"}
        className="inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--card-shadow)]"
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
                "min-h-[34px] rounded-[6px] px-2.5 text-xs font-semibold uppercase tracking-wide transition-colors " +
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
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)] shadow-[var(--card-shadow)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
      >
        {theme === "dark" ? (
          <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
        ) : (
          <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
        )}
        <span>{themeLabel}</span>
      </button>
    </div>
  );
}
