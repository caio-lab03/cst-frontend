import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/api";
import type { ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { AvaliacaoForm } from "./AvaliacaoForm";

export const metadata = {
  title: "Avaliação — CST",
};

type TentativaApi = { numero: number; nota: number; aprovado: boolean; data_hora: string };
type HistoricoAvaliacaoApi = {
  modulo_id: number;
  modulo_titulo: string;
  total_tentativas: number;
  limite_tentativas: number;
  bloqueado_para_tentativas: boolean;
  maior_nota: number | null;
  aprovado: boolean;
  tentativas: TentativaApi[];
};

export default async function AvaliacaoPage({
  params,
}: {
  params: Promise<{ moduloId: string }>;
}) {
  const { moduloId } = await params;
  const sessao = await exigirSessao();
  if (!consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");

  const token = await obterToken();
  const [modulos, historico] = await Promise.all([
    api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined }),
    api.get<HistoricoAvaliacaoApi>(`/avaliacoes/${moduloId}/tentativas`, { token: token ?? undefined }),
  ]);
  const modulo = modulos.find((m) => String(m.id) === moduloId);
  if (!modulo) notFound();

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">Avaliação</p>
      <h1 className="text-section-title mt-1">{modulo.titulo}</h1>
      <p className="text-body mt-1 text-ink-muted">
        Nota mínima para aprovação: 70%. Limite de {historico.limite_tentativas} tentativas por módulo.
      </p>

      <Card glass className="mt-6">
        {historico.aprovado ? (
          <p className="text-body text-success">
            Você já foi aprovado(a) neste módulo (maior nota: {historico.maior_nota}%).
          </p>
        ) : historico.bloqueado_para_tentativas ? (
          <p className="text-body text-danger">
            Limite de {historico.limite_tentativas} tentativas atingido sem aprovação. Entre em contato com a
            tutoria para liberar novas tentativas.
          </p>
        ) : (
          <AvaliacaoForm moduloId={modulo.id} tentativasRestantes={historico.limite_tentativas - historico.total_tentativas} />
        )}
      </Card>

      {historico.tentativas.length > 0 && (
        <>
          <h2 className="text-subtitle mt-8">Tentativas anteriores</h2>
          <div className="mt-3 flex flex-col gap-2">
            {historico.tentativas.map((t) => (
              <div
                key={t.numero}
                className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3"
              >
                <span className="text-caption text-ink-muted">
                  Tentativa {t.numero} ·{" "}
                  {new Date(t.data_hora).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-body font-semibold">{t.nota}%</span>
                  <Badge tone={t.aprovado ? "success" : "danger"}>{t.aprovado ? "Aprovado" : "Reprovado"}</Badge>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <Button href={`/formacao/${modulo.id}/geral`} variant="outline" className="mt-8">
        Voltar ao módulo
      </Button>
    </AppShell>
  );
}
