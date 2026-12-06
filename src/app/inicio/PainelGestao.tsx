import { DonutChart, type DonutDatum } from "@/components/ui/DonutChart";
import { HierarchyView } from "@/components/ui/HierarchyView";
import { Histogram, type HistogramDatum } from "@/components/ui/Histogram";
import { SummaryLedger, type LedgerItem } from "@/components/ui/SummaryLedger";
import { cursos, perfilLabel, type Convite, type Perfil, type StatusConvite, type StatusUsuario, type Usuario } from "@/lib/dados";
import { nomeCurto } from "@/lib/nome";
import { indicadores, type CertificacaoPendente } from "./indicadores";
import { Pendencias } from "./Pendencias";

const perfis: Perfil[] = ["gestor", "coordenador", "secretario", "supervisor", "instrutor", "facilitador"];

// Mesmas cores dos carimbos: o gráfico fala a mesma língua da tabela.
const statusUsuarioInfo: { status: StatusUsuario; label: string; color: string }[] = [
  { status: "ativo", label: "Ativo", color: "var(--color-stamp-success)" },
  { status: "pendente", label: "Aguardando aprovação", color: "var(--color-stamp-warning)" },
  { status: "recusado", label: "Recusado", color: "var(--color-stamp-danger)" },
  { status: "desativado", label: "Inativo", color: "var(--color-stamp-neutral)" },
];

const statusConviteInfo: { status: StatusConvite; label: string; color: string }[] = [
  { status: "enviado", label: "Enviado", color: "var(--color-stamp-info)" },
  { status: "aberto", label: "Aguardando cadastro", color: "var(--color-stamp-warning)" },
  { status: "usado", label: "Aceito", color: "var(--color-stamp-success)" },
  { status: "cancelado", label: "Cancelado", color: "var(--color-stamp-neutral)" },
  { status: "expirado", label: "Expirado", color: "#9ca3af" },
];

/** Gestor (visão institucional) e Coordenação/Secretaria (visão operacional). */
export function PainelGestao({
  sessao,
  usuarios,
  convites,
  certificacoes,
}: {
  sessao: Usuario;
  usuarios: Usuario[];
  convites: Convite[];
  certificacoes: CertificacaoPendente[];
}) {
  const ehGestor = sessao.perfil === "gestor";
  const n = indicadores(usuarios, convites, certificacoes);
  const certificacoesPendentes = n.certificacoesPrimeiraInstancia + n.certificacoesValidacao;

  const ledger: LedgerItem[] = ehGestor
    ? [
        { label: "Participantes ativos", value: n.participantesAtivos, href: "/usuarios" },
        { label: "Supervisores ativos", value: n.supervisores },
        { label: "Instrutores em formação", value: n.instrutoresEmFormacao },
        { label: "Instrutores formadores", value: n.instrutoresFormadores },
        { label: "Facilitadores ativos", value: n.facilitadores },
        { label: "Certificações pendentes", value: certificacoesPendentes, href: "/certificacoes", acao: true },
      ]
    : [
        { label: "Cadastros aguardando aprovação", value: n.pendentes.total, href: "/usuarios/pendentes", acao: true },
        { label: "Convites aguardando cadastro", value: n.convitesAguardandoCadastro, href: "/usuarios/convites" },
        { label: "Certificações aguardando validação", value: n.certificacoesValidacao, href: "/certificacoes", acao: true },
        { label: "Aguardando 1ª aprovação", value: n.certificacoesPrimeiraInstancia, href: "/certificacoes" },
      ];

  const pendencias = [
    {
      label: "Cadastros aguardando aprovação",
      quantidade: n.pendentes.total,
      href: "/usuarios/pendentes",
      responsavel: "Você pode decidir sobre qualquer perfil",
    },
    {
      label: "Certificações aguardando validação",
      quantidade: n.certificacoesValidacao,
      href: "/certificacoes",
      responsavel: "2ª instância — Coordenação, Secretaria ou Gestão",
    },
    {
      label: "Certificações aguardando 1ª aprovação",
      quantidade: n.certificacoesPrimeiraInstancia,
      href: "/certificacoes",
      responsavel: "1ª instância — Supervisor ou Instrutor formador responsável",
    },
    {
      label: "Convites aguardando cadastro",
      quantidade: n.convitesAguardandoCadastro,
      href: "/usuarios/convites",
      responsavel: "Depende da pessoa convidada concluir o cadastro",
      acao: false,
    },
  ];

  // Gestor vê a estrutura inteira; Coordenação/Secretaria acompanham a equipe de formação.
  const perfisDoGrafico: Perfil[] = ehGestor ? perfis : ["instrutor", "facilitador"];
  const populacao = usuarios.filter((u) => perfisDoGrafico.includes(u.perfil));
  const porPerfil: HistogramDatum[] = perfisDoGrafico.map((p) => ({
    label: perfilLabel[p],
    value: usuarios.filter((u) => u.perfil === p).length,
  }));
  const porStatus: DonutDatum[] = statusUsuarioInfo.map(({ status, label, color }) => ({
    label,
    value: populacao.filter((u) => u.status === status).length,
    color,
  }));
  const porConvite: DonutDatum[] = statusConviteInfo.map(({ status, label, color }) => ({
    label,
    value: convites.filter((c) => c.status === status).length,
    color,
  }));
  const porCurso: HistogramDatum[] = cursos.map((curso) => ({
    label: curso,
    value: populacao.filter((u) => u.curso === curso).length,
  }));

  return (
    <>
      <p className="text-label text-ink-muted">{ehGestor ? "Visão institucional" : "Visão operacional"}</p>
      <h1 className="text-page-title mt-1">Painel de {ehGestor ? "gestão" : "coordenação"}</h1>
      <p className="text-body mt-1 text-ink-muted">
        {nomeCurto(sessao.nome)},{" "}
        {ehGestor
          ? "esta é a situação atual do programa, calculada a partir dos cadastros, convites e certificações."
          : "estas são as filas que dependem da sua equipe hoje."}
      </p>

      <SummaryLedger items={ledger} className="mt-6" />

      <section aria-labelledby="pendencias" className="mt-10">
        <h2 id="pendencias" className="text-subtitle">Pendências que exigem ação</h2>
        <p className="text-caption mt-1 text-ink-muted">
          A certificação passa por duas instâncias; a 1ª aprovação não é a certificação final.
        </p>
        <div className="mt-4">
          <Pendencias itens={ehGestor ? pendencias : pendencias.slice(0, 3)} />
        </div>
      </section>

      {ehGestor ? (
        <section aria-labelledby="estrutura" className="mt-10">
          <h2 id="estrutura" className="text-subtitle">Estrutura de responsabilidades</h2>
          <p className="text-caption mt-1 text-ink-muted">
            Cada nível aprova o cadastro e a 1ª instância da certificação do nível seguinte.
          </p>
          <div className="mt-4">
            <HierarchyView
              niveis={[
                { nivel: "Gestão", descricao: "Gestor, Coordenação e Secretaria", ativos: n.gestao, pendentes: n.pendentes.gestao },
                { nivel: "Supervisão", descricao: "Forma instrutores", ativos: n.supervisores, pendentes: n.pendentes.supervisores },
                {
                  nivel: "Instrutores",
                  descricao: "Em formação e formadores",
                  ativos: n.instrutoresEmFormacao + n.instrutoresFormadores,
                  detalhe: `${n.instrutoresEmFormacao} em formação · ${n.instrutoresFormadores} formadores`,
                  pendentes: n.pendentes.instrutores,
                },
                { nivel: "Facilitadores", descricao: "Cuidadores em formação", ativos: n.facilitadores, pendentes: n.pendentes.facilitadores },
              ]}
            />
          </div>
        </section>
      ) : (
        <section aria-labelledby="equipe" className="mt-10">
          <h2 id="equipe" className="text-subtitle">Equipe de formação</h2>
          <SummaryLedger
            className="mt-4"
            items={[
              { label: "Instrutores em formação", value: n.instrutoresEmFormacao },
              { label: "Instrutores formadores", value: n.instrutoresFormadores },
              { label: "Facilitadores ativos", value: n.facilitadores },
            ]}
          />
        </section>
      )}

      <section aria-labelledby="indicadores" className="mt-10">
        <h2 id="indicadores" className="text-subtitle">
          {ehGestor ? "Distribuição da plataforma" : "Distribuição da equipe de formação"}
        </h2>
        <p className="text-caption mt-1 text-ink-muted">
          Contagens de pessoas e convites registrados hoje. Ainda não há série histórica.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Grafico titulo="Pessoas por perfil">
            <Histogram data={porPerfil} />
          </Grafico>
          <Grafico titulo="Pessoas por situação do cadastro">
            <DonutChart data={porStatus} totalLabel="Pessoas" />
          </Grafico>
          <Grafico titulo="Convites por situação">
            <DonutChart data={porConvite} totalLabel="Convites" />
          </Grafico>
          <Grafico titulo="Pessoas por curso">
            <Histogram data={porCurso} color="var(--color-stamp-success)" colorHover="#00521f" />
          </Grafico>
        </div>
      </section>
    </>
  );
}

function Grafico({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <figure className="surface rounded-lg p-5">
      <figcaption className="text-label text-ink-muted">{titulo}</figcaption>
      <div className="mt-4">{children}</div>
    </figure>
  );
}
