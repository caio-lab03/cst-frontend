import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { IconCheck, IconMail, IconUsers } from "@/components/layout/icons";
import { Card } from "@/components/ui/Card";
import { DonutChart, type DonutDatum } from "@/components/ui/DonutChart";
import { Histogram, type HistogramDatum } from "@/components/ui/Histogram";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { api } from "@/lib/api";
import { cursos, perfilLabel, type Perfil, type StatusConvite, type StatusUsuario } from "@/lib/dados";
import {
  conviteDaApi,
  usuarioDaApi,
  type ConviteApi,
  type DashboardApi,
  type UsuarioApi,
} from "@/lib/mapeamento";
import { consomeJornadaDeCurso, perfisBase } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Início — CST",
};

const perfis: Perfil[] = ["gestor", "coordenador", "secretario", "supervisor", "instrutor", "facilitador"];

// Ordem e cores validadas para contraste/daltonismo (skill de dataviz): nunca
// colocar vermelho e verde lado a lado no mesmo gráfico de rosca.
const statusUsuarioInfo: { status: StatusUsuario; label: string; color: string }[] = [
  { status: "ativo", label: "Ativo", color: "var(--color-success)" },
  { status: "pendente", label: "Pendente", color: "var(--color-warning)" },
  { status: "recusado", label: "Recusado", color: "var(--color-danger)" },
  { status: "desativado", label: "Desativado", color: "var(--color-ink-muted)" },
];

const statusConviteInfo: { status: StatusConvite; label: string; color: string }[] = [
  { status: "enviado", label: "Enviado", color: "var(--color-primary)" },
  { status: "aberto", label: "Aberto", color: "var(--color-warning)" },
  { status: "usado", label: "Usado", color: "var(--color-success)" },
  { status: "cancelado", label: "Cancelado", color: "var(--color-ink-muted)" },
  { status: "expirado", label: "Expirado", color: "var(--color-danger)" },
];

export default async function InicioPage() {
  const sessao = await exigirSessao();
  const gestao = !consomeJornadaDeCurso(sessao);
  const token = await obterToken();

  if (gestao) {
    const [usuariosApi, pendentesApi, convitesApi] = await Promise.all([
      api.get<UsuarioApi[]>("/usuarios", { token: token ?? undefined }),
      api.get<UsuarioApi[]>("/usuarios/pendentes", { token: token ?? undefined }),
      api.get<ConviteApi[]>("/usuarios/convites", { token: token ?? undefined }),
    ]);
    const usuarios = usuariosApi.map(usuarioDaApi);
    const convites = convitesApi.map(conviteDaApi);

    const pendentes = pendentesApi.length;
    const equipe = usuarios.length;
    const convitesAbertos = convites.filter((c) => c.status === "enviado" || c.status === "aberto").length;

    // Gestor Geral monitora toda a estrutura administrativa da plataforma.
    // Coordenador/Secretário acompanham a equipe de formação inteira
    // (Instrutores e Facilitadores). Supervisor só acompanha os Instrutores
    // que está formando — ainda não gerencia Facilitador (projeto-isd.md). Por
    // isso cada painel usa um recorte diferente dos mesmos dados, não o mesmo
    // gráfico com outro rótulo.
    const ehGestor = sessao.perfil === "gestor";
    const ehSupervisor = sessao.perfil === "supervisor";
    const mostraIndicadoresDeEquipe = perfisBase.includes(sessao.perfil) || ehSupervisor;
    const perfisDoGrafico: Perfil[] = ehGestor ? perfis : ehSupervisor ? ["instrutor"] : ["instrutor", "facilitador"];
    const populacao = ehGestor ? usuarios : usuarios.filter((u) => perfisDoGrafico.includes(u.perfil));
    const rotuloEquipe = ehSupervisor ? "Seus instrutores" : "Sua equipe";

    const dadosPorPerfil: HistogramDatum[] = perfisDoGrafico.map((p) => ({
      label: perfilLabel[p],
      value: usuarios.filter((u) => u.perfil === p).length,
    }));
    const dadosPorStatus: DonutDatum[] = statusUsuarioInfo.map(({ status, label, color }) => ({
      label,
      value: populacao.filter((u) => u.status === status).length,
      color,
    }));
    const dadosPorConvite: DonutDatum[] = statusConviteInfo.map(({ status, label, color }) => ({
      label,
      value: convites.filter((c) => c.status === status).length,
      color,
    }));
    const dadosPorCurso: HistogramDatum[] = cursos.map((curso) => ({
      label: curso,
      value: populacao.filter((u) => u.curso === curso).length,
    }));

    return (
      <AppShell>
        <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
          Bem-vindo(a), {sessao.nome}
        </p>
        <h1 className="text-section-title mt-1">Painel de gestão</h1>
        <p className="text-body mt-1 text-ink-muted">
          Acompanhe aprovações, convites e as pessoas sob sua responsabilidade.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <Link href="/usuarios/pendentes">
            <Card glass className="h-full transition-shadow hover:shadow-[0_12px_40px_rgba(30,39,73,0.12)]">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warning-subtle text-institutional">
                  <IconCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                    Aprovações pendentes
                  </p>
                  <p className="mt-1 text-3xl font-bold text-ink">{pendentes}</p>
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/usuarios">
            <Card glass className="h-full transition-shadow hover:shadow-[0_12px_40px_rgba(30,39,73,0.12)]">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                  <IconUsers className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                    Pessoas no seu escopo
                  </p>
                  <p className="mt-1 text-3xl font-bold text-ink">{equipe}</p>
                </div>
              </div>
            </Card>
          </Link>
          <Link href="/usuarios/convites">
            <Card glass className="h-full transition-shadow hover:shadow-[0_12px_40px_rgba(30,39,73,0.12)]">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success-subtle text-success">
                  <IconMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                    Convites em aberto
                  </p>
                  <p className="mt-1 text-3xl font-bold text-ink">{convitesAbertos}</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {mostraIndicadoresDeEquipe && (
          <>
            <h2 className="text-subtitle mt-10">
              {ehGestor ? "Indicadores da plataforma" : `Indicadores de ${rotuloEquipe.toLowerCase()}`}
            </h2>
            <p className="text-caption mt-1 text-ink-muted">
              {ehGestor
                ? "Visão agregada de todos os perfis, com base na base de usuários e convites atual."
                : ehSupervisor
                  ? "Visão dos instrutores que você está formando e dos convites em andamento."
                  : "Visão da sua equipe de formação — Instrutores e Facilitadores — e dos convites em andamento."}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card glass>
                <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                  {ehGestor ? "Usuários por perfil" : `${rotuloEquipe} por perfil`}
                </p>
                <div className="mt-2">
                  <Histogram data={dadosPorPerfil} />
                </div>
              </Card>
              <Card glass>
                <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                  {ehGestor ? "Usuários por status" : `Status d${ehSupervisor ? "os seus instrutores" : "a sua equipe"}`}
                </p>
                <div className="mt-5">
                  <DonutChart data={dadosPorStatus} totalLabel={ehGestor ? "Usuários" : "Equipe"} />
                </div>
              </Card>
              <Card glass>
                <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                  Convites por status
                </p>
                <div className="mt-5">
                  <DonutChart data={dadosPorConvite} totalLabel="Convites" />
                </div>
              </Card>
              <Card glass>
                <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
                  {ehGestor ? "Usuários por curso" : `${rotuloEquipe} por curso`}
                </p>
                <div className="mt-2">
                  <Histogram data={dadosPorCurso} color="var(--color-success)" colorHover="#046b29" />
                </div>
              </Card>
            </div>
          </>
        )}
      </AppShell>
    );
  }

  // Facilitador e Instrutor em formação: jornada de consumo de conteúdo formativo.
  const dashboard = await api.get<DashboardApi>("/dashboard", { token: token ?? undefined });

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Bem-vindo(a), {sessao.nome}
      </p>
      <h1 className="text-section-title mt-1">Continue sua jornada</h1>
      <p className="text-body mt-1 text-ink-muted">
        Acompanhe o progresso da formação e seus próximos compromissos.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <div className="relative overflow-hidden rounded-2xl bg-[#546af0] p-8 text-white">
          <p className="text-caption relative font-semibold uppercase tracking-wide text-white/70">
            Em andamento
          </p>
          <h2 className="text-subtitle relative mt-2">
            {dashboard.modulo_em_andamento?.titulo ?? "Nenhum módulo em andamento"}
          </h2>
          <p className="text-caption relative mt-1 text-white/80">
            {dashboard.modulo_em_andamento
              ? `${dashboard.modulo_em_andamento.progresso_percentual}% concluído`
              : "Assim que você iniciar uma formação, o progresso aparece aqui."}
          </p>
        </div>

        <div className="rounded-2xl bg-warning-subtle p-6">
          <p className="text-caption font-semibold uppercase tracking-wide text-institutional">
            Próximo encontro
          </p>
          <h3 className="text-subtitle mt-2 text-ink">
            {dashboard.proximo_encontro?.titulo ?? "Nenhum encontro agendado"}
          </h3>
          <p className="text-caption mt-1 text-ink-muted">
            {dashboard.proximo_encontro
              ? new Date(dashboard.proximo_encontro.data_hora).toLocaleString("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })
              : "Os encontros marcados aparecem aqui."}
          </p>
        </div>
      </div>

      <h3 className="text-subtitle mt-10">Visão geral</h3>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card>
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Progresso geral
          </p>
          <p className="mt-2 text-3xl font-bold">{dashboard.progresso_geral_percentual}%</p>
          <div className="mt-4">
            <ProgressBar percentual={dashboard.progresso_geral_percentual} />
          </div>
        </Card>

        <Card>
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Pendências
          </p>
          <p className="mt-2 text-3xl font-bold">{dashboard.total_pendencias}</p>
          <p className="text-caption mt-3 text-ink-muted">
            {dashboard.total_pendencias === 0 ? "Nenhuma pendência" : "Atividades aguardando você"}
          </p>
        </Card>

        <Card>
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Materiais recentes
          </p>
          {dashboard.materiais_recentes.length === 0 ? (
            <p className="text-caption mt-3 text-ink-muted">Nenhum material disponível ainda</p>
          ) : (
            <ul className="mt-3 space-y-1 text-caption text-ink-muted">
              {dashboard.materiais_recentes.slice(0, 3).map((m, i) => (
                <li key={m.id ?? i}>{m.titulo}</li>
              ))}
            </ul>
          )}
          <Link
            href="/materiais"
            className="text-caption mt-4 inline-block font-semibold text-primary"
          >
            Ver todos os materiais
          </Link>
        </Card>
      </div>
    </AppShell>
  );
}
