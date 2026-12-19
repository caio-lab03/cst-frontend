import { AppShell } from "@/components/layout/AppShell";

export const metadata = {
  title: "Acessibilidade — CST",
};

const recursos = [
  {
    nome: "Tamanho do texto",
    descricao: "Os botões A− e A+, no topo da página, ajustam o texto de 100% a 150%.",
  },
  {
    nome: "Alto contraste",
    descricao:
      "Use o ícone de contraste (círculo meio preenchido), no topo da página, para escolher entre as cores padrão, o alto contraste escuro (fundo preto) e o alto contraste claro (fundo branco).",
  },
  {
    nome: "Tradução para Libras",
    descricao:
      "O botão azul na lateral direita abre o VLibras, ferramenta do Governo Federal. Com ele aberto, clique em um texto para ver a tradução em Libras. A tradução é feita pelos servidores do VLibras.",
  },
];

export default function AcessibilidadePage() {
  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Compromisso
      </p>
      <h1 className="text-section-title mt-1">Acessibilidade</h1>
      <p className="text-body mt-4 max-w-2xl text-ink-muted">
        Estes recursos estão disponíveis em todas as páginas, inclusive na tela
        de entrada. As escolhas de texto e contraste ficam salvas neste
        navegador.
      </p>
      <dl className="mt-6 max-w-2xl divide-y divide-border border-y border-border">
        {recursos.map((r) => (
          <div key={r.nome} className="py-4">
            <dt className="text-body font-semibold">{r.nome}</dt>
            <dd className="text-body mt-1 text-ink-muted">{r.descricao}</dd>
          </div>
        ))}
      </dl>
    </AppShell>
  );
}
