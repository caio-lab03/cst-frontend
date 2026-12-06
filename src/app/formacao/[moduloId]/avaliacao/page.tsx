import { notFound, redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { SummaryLedger } from "@/components/ui/SummaryLedger";
import { api } from "@/lib/api";
import type { ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { situacaoTentativa } from "@/lib/status";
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
      <h1 className="text-section-title">Avaliação — {modulo.titulo}</h1>

      <SummaryLedger
        className="mt-6"
        items={[
          { label: "Nota mínima", value: "70%" },
          { label: "Tentativas usadas", value: `${historico.total_tentativas}/${historico.limite_tentativas}` },
          { label: "Maior nota", value: historico.maior_nota === null ? "—" : `${historico.maior_nota}%` },
        ]}
      />

      <Card className="mt-6">
        {historico.aprovado ? (
          <p className="text-body text-stamp-success">
            Você já foi aprovado(a) neste módulo (maior nota: {historico.maior_nota}%).
          </p>
        ) : historico.bloqueado_para_tentativas ? (
          <p className="text-body text-stamp-danger">
            Limite de {historico.limite_tentativas} tentativas atingido sem aprovação. Entre em contato com a
            tutoria para liberar novas tentativas.
          </p>
        ) : (
          <AvaliacaoForm moduloId={modulo.id} tentativasRestantes={historico.limite_tentativas - historico.total_tentativas} />
        )}
      </Card>

      {historico.tentativas.length > 0 && (
        <>
          <h2 className="text-subtitle mt-8 mb-3">Histórico de tentativas</h2>
          <ol className="surface divide-y divide-border rounded-lg">
            {historico.tentativas.map((t) => (
              <li key={t.numero} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <span className="text-caption text-ink-muted">
                  Tentativa <span className="font-mono tabular-nums text-ink">{t.numero}</span> ·{" "}
                  <span className="font-mono tabular-nums">
                    {new Date(t.data_hora).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                  </span>
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-body tabular-nums">{t.nota}%</span>
                  <StatusStamp situacao={situacaoTentativa(t.aprovado)} />
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      <Button href={`/formacao/${modulo.id}/geral`} variant="outline" className="mt-8">
        Voltar ao módulo
      </Button>
    </AppShell>
  );
}
