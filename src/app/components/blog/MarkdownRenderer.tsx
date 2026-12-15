import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--foreground)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="break-words rounded-[4px] border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-xs text-[var(--accent)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

function isSeparatorRow(line: string): boolean {
  return /^\|(\s*:?-+:?\s*\|)+$/.test(line.trim());
}

function parseCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((c) => c.trim());
}

function severityStyle(cell: string): React.CSSProperties | null {
  if (cell === "Critical") {
    return { backgroundColor: "#991B1B", color: "#FFFFFF", borderColor: "#991B1B" };
  }
  if (cell === "High") {
    return { backgroundColor: "#9A3412", color: "#FFFFFF", borderColor: "#9A3412" };
  }
  if (cell === "Medium") {
    return { backgroundColor: "#92400E", color: "#FFFFFF", borderColor: "#92400E" };
  }
  if (cell === "Low") {
    return { backgroundColor: "#075985", color: "#FFFFFF", borderColor: "#075985" };
  }
  return null;
}

export function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.trim().split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-8 mb-3 text-xl font-semibold tracking-tight text-[var(--foreground)]"
        >
          {renderInline(line.slice(3))}
        </h2>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-6 mb-2 text-lg font-medium tracking-tight text-[var(--foreground)]"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (isTableRow(line)) {
      const tableLines: string[] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        tableLines.push(lines[i]);
        i += 1;
      }

      const headers = parseCells(tableLines[0]);
      const dataStart = tableLines.length > 1 && isSeparatorRow(tableLines[1]) ? 2 : 1;
      const rows = tableLines.slice(dataStart).map(parseCells);

      blocks.push(
        <div key={`tbl-${i}`} className="my-6 overflow-x-auto rounded-[10px] border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead
              className="border-b border-[var(--border)] bg-[var(--surface)] text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <tr>
                {headers.map((h, idx) => (
                  <th key={idx} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[var(--surface)]">
                  {row.map((cell, cIdx) => {
                    const sevStyle = severityStyle(cell);
                    return (
                      <td key={cIdx} className="px-4 py-2.5 text-[var(--foreground)]">
                        {sevStyle ? (
                          <span
                            style={sevStyle}
                            className="inline-block rounded-[4px] border px-2 py-0.5 text-xs font-medium"
                          >
                            {cell}
                          </span>
                        ) : (
                          renderInline(cell)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2 text-sm leading-relaxed text-[var(--body-foreground)] md:text-base">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[var(--body-foreground)] md:text-base">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("- ") &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !isTableRow(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p key={`p-${i}`} className="my-4 text-sm leading-[1.8] text-[var(--body-foreground)] md:text-base">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="max-w-none">{blocks}</div>;
}
