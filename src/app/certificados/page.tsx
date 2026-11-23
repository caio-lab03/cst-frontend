import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatarData } from "@/lib/dados";
import { api } from "@/lib/api";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Certificados — CST",
};

type SolicitacaoApi = {
  id: number;
  modulo_titulo: string;
  nota: number;
  status: "aguardando_aprovacao" | "aguardando_validacao" | "emitido" | "recusado";
  criado_em: string;
  certificado?: {
    codigo_validacao: string;
    data_emissao: string;
    data_validade: string;
    link_autenticidade: string;
  } | null;
};

const statusInfo: Record<SolicitacaoApi["status"], { label: string; tone: "warning" | "primary" | "success" | "danger" }> = {
  aguardando_aprovacao: { label: "Aguardando aprovação do formador", tone: "warning" },
  aguardando_validacao: { label: "Aguardando validação da Coordenação", tone: "primary" },
  emitido: { label: "Certificado emitido", tone: "success" },
  recusado: { label: "Recusado", tone: "danger" },
};

export default async function CertificadosPage() {
  const sessao = await exigirSessao();
  if (!consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");

  const token = await obterToken();
  const solicitacoes = await api.get<SolicitacaoApi[]>("/avaliacoes/certificacoes/minhas", {
    token: token ?? undefined,
  });

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">Minha certificação</p>
      <h1 className="text-section-title mt-1">Certificados</h1>
      <p className="text-body mt-1 text-ink-muted">
        O certificado é emitido depois da aprovação do seu formador direto e da validação da Coordenação.
      </p>

      {solicitacoes.length === 0 ? (
        <Card glass className="mt-6">
          <p className="text-body text-ink-muted">
            Nenhuma solicitação de certificação ainda. Ela aparece aqui quando você concluir a trilha formativa.
          </p>
        </Card>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {solicitacoes.map((s) => (
            <Card key={s.id} glass>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-body font-semibold text-ink">{s.modulo_titulo}</h2>
                <Badge tone={statusInfo[s.status].tone}>{statusInfo[s.status].label}</Badge>
              </div>
              <p className="text-caption mt-2 text-ink-muted">
                Nota: {s.nota}% · Solicitado em {formatarData(s.criado_em)}
              </p>
              {s.certificado && (
                <div className="mt-4 rounded-xl bg-success-subtle p-4">
                  <p className="text-caption font-semibold text-success">
                    Código de validação: {s.certificado.codigo_validacao}
                  </p>
                  <p className="text-caption mt-1 text-ink-muted">
                    Válido até {formatarData(s.certificado.data_validade)}
                  </p>
                  <a
                    href={s.certificado.link_autenticidade}
                    target="_blank"
                    rel="noreferrer"
                    className="text-caption mt-2 inline-block font-semibold text-primary"
                  >
                    Verificar autenticidade →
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
