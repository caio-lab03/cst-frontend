import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { CertificationWorkflow } from "@/components/ui/CertificationWorkflow";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { api } from "@/lib/api";
import { formatarData } from "@/lib/dados";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { situacaoCertificacao, type StatusCertificacao } from "@/lib/status";

export const metadata = {
  title: "Certificados — CST",
};

type SolicitacaoApi = {
  id: number;
  usuario_perfil: string;
  modulo_titulo: string;
  nota: number;
  status: StatusCertificacao;
  criado_em: string;
  decidido_em?: string | null;
  certificado?: {
    codigo_validacao: string;
    data_emissao: string;
    data_validade: string;
    link_autenticidade: string;
  } | null;
};

export default async function CertificadosPage() {
  const sessao = await exigirSessao();
  // Instrutor já formador continua com acesso ao certificado que obteve.
  if (!consomeJornadaDeCurso(sessao) && sessao.perfil !== "instrutor") redirect("/nao-autorizado");

  const token = await obterToken();
  const solicitacoes = await api.get<SolicitacaoApi[]>("/avaliacoes/certificacoes/minhas", {
    token: token ?? undefined,
  });

  return (
    <AppShell>
      <h1 className="text-section-title">Certificação</h1>
      <p className="text-body mt-1 max-w-2xl text-ink-muted">
        A certificação passa por duas instâncias: primeiro o seu formador direto aprova, depois a Coordenação valida.
        Só depois das duas o certificado é considerado validado.
      </p>

      <section className="mt-6" aria-labelledby="requisito">
        <h2 id="requisito" className="text-label text-ink-muted">
          Requisito para a certificação
        </h2>
        <p className="text-body mt-1 text-ink">
          Ser aprovado (nota mínima de 70%) na avaliação do módulo que conclui a trilha formativa. A solicitação é
          registrada automaticamente quando isso acontece.
        </p>
      </section>

      {solicitacoes.length === 0 ? (
        <Card className="mt-6">
          <p className="text-body text-ink-muted">
            Você ainda não possui solicitação de certificação. Ela aparece aqui quando o requisito acima for cumprido.
          </p>
        </Card>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {solicitacoes.map((s) => (
            <Card key={s.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-label text-ink-muted">Solicitação</p>
                  <h2 className="text-subtitle text-ink">{s.modulo_titulo}</h2>
                  <p className="mt-1 font-mono text-xs tabular-nums text-ink-muted">
                    Nº {String(s.id).padStart(5, "0")} · registrada em {formatarData(s.criado_em)}
                  </p>
                </div>
                <StatusStamp situacao={situacaoCertificacao(s.status, s.usuario_perfil)} />
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <CertificationWorkflow solicitacao={s} />
              </div>

              {s.certificado && (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-label text-ink-muted">Certificado</p>
                  <dl className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <dt className="text-caption text-ink-muted">Código de validação</dt>
                      <dd className="font-mono text-sm tabular-nums text-ink">{s.certificado.codigo_validacao}</dd>
                    </div>
                    <div>
                      <dt className="text-caption text-ink-muted">Emitido em</dt>
                      <dd className="font-mono text-sm tabular-nums text-ink">{formatarData(s.certificado.data_emissao)}</dd>
                    </div>
                    <div>
                      <dt className="text-caption text-ink-muted">Válido até</dt>
                      <dd className="font-mono text-sm tabular-nums text-ink">{formatarData(s.certificado.data_validade)}</dd>
                    </div>
                  </dl>
                  <a
                    href={s.certificado.link_autenticidade}
                    target="_blank"
                    rel="noreferrer"
                    className="text-caption mt-3 inline-block font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    Verificar autenticidade
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
