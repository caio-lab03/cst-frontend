import Link from "next/link";
import type { ReactNode } from "react";

export type LedgerItem = {
  label: string;
  value: ReactNode;
  href?: string;
  /** Pendência que exige ação: destaque discreto quando o valor é > 0. */
  acao?: boolean;
  nota?: string;
};

/** Linha de indicadores: uma folha só, células separadas por filetes, números em mono. */
export function SummaryLedger({ items, className = "" }: { items: LedgerItem[]; className?: string }) {
  return (
    <div className={`surface overflow-hidden rounded-lg ${className}`}>
      {/* margem negativa esconde os filetes da última coluna/linha sob a borda do card */}
      <ul className="-mr-px -mb-px flex flex-wrap">
        {items.map((item) => {
          const destaque = item.acao && typeof item.value === "number" && item.value > 0;
          const conteudo = (
            <>
              <span className="text-label block text-ink-muted">{item.label}</span>
              {/* mt-auto: números alinhados na base mesmo quando o rótulo quebra em duas linhas */}
              <span
                className={`mt-auto block pt-2 font-mono text-[1.75rem] leading-8 tabular-nums ${
                  destaque ? "text-stamp-warning" : "text-ink"
                }`}
              >
                {item.value}
              </span>
              {item.nota && <span className="text-caption mt-1 block text-ink-muted">{item.nota}</span>}
            </>
          );
          return (
            <li key={item.label} className="min-w-[9.5rem] flex-1 border-r border-b border-border">
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex h-full flex-col p-5 transition-colors duration-150 hover:bg-background"
                >
                  {conteudo}
                </Link>
              ) : (
                <div className="flex h-full flex-col p-5">{conteudo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
