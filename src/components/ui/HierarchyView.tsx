export type NivelHierarquia = {
  nivel: string;
  descricao: string;
  ativos: number;
  /** Cadastros aguardando aprovação neste nível — indica gargalo. */
  pendentes: number;
  detalhe?: string;
};

/** Distribuição de responsabilidades por nível, com pendências que indicam gargalo. */
export function HierarchyView({ niveis }: { niveis: NivelHierarquia[] }) {
  return (
    <ol className="surface grid grid-cols-1 overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4">
      {niveis.map((n, i) => (
        <li
          key={n.nivel}
          className="border-b border-border p-5 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0"
        >
          <p className="text-label text-ink-muted">
            <span className="font-mono tabular-nums">{String(i + 1).padStart(2, "0")}</span> · {n.nivel}
          </p>
          <p className="text-caption mt-0.5 text-ink-muted">{n.descricao}</p>
          <p className="mt-3 font-mono text-[1.75rem] leading-8 tabular-nums text-ink">{n.ativos}</p>
          <p className="text-caption text-ink-muted">{n.ativos === 1 ? "ativo" : "ativos"}</p>
          {n.detalhe && <p className="text-caption mt-2 text-ink">{n.detalhe}</p>}
          {n.pendentes > 0 && (
            <p className="text-caption mt-2 font-semibold text-stamp-warning">
              <span className="font-mono tabular-nums">{n.pendentes}</span> aguardando aprovação
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
