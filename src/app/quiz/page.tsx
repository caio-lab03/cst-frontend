import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { Tabela, Vazio } from "@/components/usuarios/Tabela";
import { api } from "@/lib/api";
import type { ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { situacaoTentativa } from "@/lib/status";

export const metadata = {
  title: "Quiz — CST",
};

type HistoricoApi = { total_tentativas: number; limite_tentativas: number; maior_nota: number | null; aprovado: boolean };

export default async function QuizPage() {
  const sessao = await exigirSessao();
  if (!consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");

  const opcoes = { token: (await obterToken()) ?? undefined };
  const modulos = await api.get<ModuloApi[]>("/dashboard/modulos", opcoes);
  const historicos = await Promise.all(
    modulos.map((m) => api.get<HistoricoApi>(`/avaliacoes/${m.id}/tentativas`, opcoes)),
  );

  return (
    <AppShell>
      <h1 className="text-page-title">Quiz</h1>
      <p className="text-body mt-1 mb-6 text-ink-muted">Uma avaliação por módulo, com nota mínima de 70%.</p>
      {modulos.length === 0 ? (
        <Vazio>Nenhum módulo disponível.</Vazio>
      ) : (
        <Tabela colunas={["Módulo", "Tentativas", "Maior nota", "Situação", "Ação"]}>
          {modulos.map((m, i) => {
            const h = historicos[i];
            return (
              <tr key={m.id}>
                <td className="px-4 py-3 font-semibold">{m.titulo}</td>
                <td className="px-4 py-3 font-mono tabular-nums">
                  {h.total_tentativas}/{h.limite_tentativas}
                </td>
                <td className="px-4 py-3 font-mono tabular-nums">{h.maior_nota === null ? "—" : `${h.maior_nota}%`}</td>
                <td className="px-4 py-3">
                  <StatusStamp
                    situacao={h.total_tentativas ? situacaoTentativa(h.aprovado) : { label: "Não realizado", tone: "neutral" }}
                  />
                </td>
                <td className="px-4 py-3">
                  <Button href={`/formacao/${m.id}/avaliacao`} variant="outline" className="!px-4 !py-2">
                    Abrir<span className="sr-only"> quiz de {m.titulo}</span>
                  </Button>
                </td>
              </tr>
            );
          })}
        </Tabela>
      )}
    </AppShell>
  );
}
