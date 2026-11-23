import type { ReactNode } from "react";

export function Tabela({ colunas, children }: { colunas: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[640px] text-left text-caption">
        <thead className="border-b border-border text-ink-muted">
          <tr>
            {colunas.map((c) => (
              <th key={c} className="px-4 py-3 font-semibold uppercase tracking-wide">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  );
}

export function Vazio({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-border bg-surface p-6 text-caption text-ink-muted">
      {children}
    </p>
  );
}
