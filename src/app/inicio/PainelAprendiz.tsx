import Link from "next/link";
import { LearningPath } from "@/components/ui/LearningPath";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { SummaryLedger } from "@/components/ui/SummaryLedger";
import type { Usuario } from "@/lib/dados";
import type { DashboardApi, ModuloApi } from "@/lib/mapeamento";
import { nomeCurto } from "@/lib/nome";
import { situacaoCertificacao, type StatusCertificacao } from "@/lib/status";

/** Facilitador e Instrutor em formação: a trilha é o centro da tela. */
export function PainelAprendiz({
  sessao,
  dashboard,
  modulos,
  certificacoes,
}: {
  sessao: Usuario;
  dashboard: DashboardApi;
  modulos: ModuloApi[];
  certificacoes: { status: StatusCertificacao; criado_em: string }[];
}) {
  const concluidos = modulos.filter((m) => m.progresso_percentual >= 100).length;
  const emAndamento = modulos.filter((m) => m.progresso_percentual > 0 && m.progresso_percentual < 100).length;
  const proximo = modulos.find((m) => m.progresso_percentual < 100);
  const ultima = [...certificacoes].sort((a, b) => b.criado_em.localeCompare(a.criado_em))[0];
  const encontro = dashboard.proximo_encontro;

  return (
    <>
      <p className="text-label text-ink-muted">Minha formação</p>
      <h1 className="text-page-title mt-1">Olá, {nomeCurto(sessao.nome)}</h1>
      <p className="text-body mt-1 text-ink-muted">
        {proximo ? "Continue de onde parou na trilha formativa." : "Você concluiu todos os módulos da trilha."}
      </p>

      <SummaryLedger
        className="mt-6"
        items={[
          { label: "Módulos concluídos", value: `${concluidos}/${modulos.length}`, href: "/formacao" },
          { label: "Em andamento", value: emAndamento },
          { label: "Progresso geral", value: `${dashboard.progresso_geral_percentual}%` },
          {
            label: "Certificação",
            value: (
              <span className="inline-block align-middle font-sans">
                {ultima ? (
                  <StatusStamp situacao={situacaoCertificacao(ultima.status, sessao.perfil)} />
                ) : (
                  <span className="text-sm text-ink-muted">Não solicitada</span>
                )}
              </span>
            ),
            href: "/certificados",
          },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="proximo" className="surface rounded-lg border-l-[3px] border-l-primary p-6">
          <p id="proximo" className="text-label text-ink-muted">
            {proximo ? "Próximo passo" : "Trilha concluída"}
          </p>
          {proximo ? (
            <>
              <h2 className="text-subtitle mt-2">
                <span className="font-mono text-ink-muted">
                  {String(modulos.indexOf(proximo) + 1).padStart(2, "0")}
                </span>{" "}
                {proximo.titulo}
              </h2>
              <p className="text-caption mt-1 text-ink-muted">
                <span className="font-mono tabular-nums">{proximo.progresso_percentual}%</span> concluído
              </p>
              <Link
                href={`/formacao/${proximo.id}/geral`}
                className="mt-4 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-on-solid transition-[background-color,transform] duration-150 hover:bg-institutional active:scale-[0.98]"
              >
                {proximo.progresso_percentual > 0 ? "Continuar módulo" : "Iniciar módulo"}
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-subtitle mt-2">Acompanhe sua certificação</h2>
              <Link href="/certificados" className="text-caption mt-3 inline-block font-semibold text-primary hover:underline">
                Ver situação da certificação
              </Link>
            </>
          )}
        </section>

        <section aria-labelledby="encontro" className="surface rounded-lg p-6">
          <p id="encontro" className="text-label text-ink-muted">Próximo encontro</p>
          {encontro ? (
            <>
              <h2 className="mt-2 text-base font-semibold text-ink">{encontro.titulo}</h2>
              <p className="mt-1 font-mono text-sm tabular-nums text-ink">
                {new Date(encontro.data_hora).toLocaleString("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </p>
            </>
          ) : (
            <p className="text-caption mt-2 text-ink-muted">Nenhum encontro agendado.</p>
          )}
          <Link href="/agenda" className="text-caption mt-3 inline-block font-semibold text-primary hover:underline">
            Ver agenda
          </Link>
        </section>
      </div>

      <section aria-labelledby="trilha" className="mt-10">
        <h2 id="trilha" className="text-subtitle">Trilha formativa</h2>
        <div className="mt-4">
          <LearningPath modulos={modulos} />
        </div>
      </section>
    </>
  );
}
