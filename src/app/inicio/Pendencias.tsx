import Link from "next/link";

/** `acao: false` = só acompanhamento (ex.: convite depende de quem foi convidado), sem destaque. */
export type Pendencia = {
  label: string;
  quantidade: number;
  href: string;
  responsavel: string;
  acao?: boolean;
};

/** Fila de ações: o que exige decisão de quem está logado, com contagem e destino. */
export function Pendencias({ itens }: { itens: Pendencia[] }) {
  return (
    <ul className="surface divide-y divide-border rounded-lg">
      {itens.map((p) => {
        const destaque = p.acao !== false && p.quantidade > 0;
        return (
          <li key={p.label}>
            <Link
              href={p.href}
              className="flex min-h-14 items-center gap-4 px-5 py-3 transition-colors duration-150 hover:bg-background"
            >
              <span
                className={`w-10 shrink-0 font-mono text-xl tabular-nums ${
                  destaque ? "text-stamp-warning" : "text-ink-muted"
                }`}
              >
                {p.quantidade}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">
                  {p.label}
                </span>
                <span className="text-caption block text-ink-muted">
                  {p.responsavel}
                </span>
              </span>
              <span className="text-caption shrink-0 font-semibold text-primary">
                {destaque ? "Revisar" : "Abrir"}
                <span className="sr-only"> — {p.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
