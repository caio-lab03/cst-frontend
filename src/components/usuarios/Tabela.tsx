import type { ReactNode } from "react";

export function Tabela({ colunas, children }: { colunas: string[]; children: ReactNode }) {
  return (
    <div className="surface overflow-x-auto rounded-lg">
      <table className="w-full min-w-[640px] text-left text-caption">
        <thead className="border-b border-border bg-background/60 text-ink-muted">
          <tr>
            {colunas.map((c) => (
              <th key={c} scope="col" className="text-label px-4 py-3">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border [&_tr]:transition-colors [&_tr:hover]:bg-background/50">
          {children}
        </tbody>
      </table>
    </div>
  );
}

export function Vazio({ children }: { children: ReactNode }) {
  return (
    <p className="surface rounded-lg p-6 text-caption text-ink-muted">
      {children}
    </p>
  );
}
