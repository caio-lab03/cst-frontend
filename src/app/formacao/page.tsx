import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { AreaFacilitador } from "@/components/ui/AreaFacilitador";
import { LearningPath } from "@/components/ui/LearningPath";
import { SummaryLedger } from "@/components/ui/SummaryLedger";
import { api } from "@/lib/api";
import type { DashboardApi, ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Formação — CST",
};

export default async function FormacaoPage() {
  const sessao = await exigirSessao();

  if (!consomeJornadaDeCurso(sessao)) {
    return (
      <AppShell>
        <h1 className="text-section-title">Treinamento de Habilidades para Cuidadores</h1>
        <AreaFacilitador titulo="A formação" />
      </AppShell>
    );
  }

  const token = await obterToken();
  const [modulos, dashboard] = await Promise.all([
    api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined }),
    api.get<DashboardApi>("/dashboard", { token: token ?? undefined }),
  ]);

  const concluidos = modulos.filter((m) => m.progresso_percentual >= 100).length;
  const emAndamento = modulos.filter((m) => m.progresso_percentual > 0 && m.progresso_percentual < 100).length;

  return (
    <AppShell>
      <h1 className="text-section-title">Minha trilha formativa</h1>
      <p className="text-body mt-1 text-ink-muted">Treinamento de Habilidades para Cuidadores — acompanhe cada etapa.</p>

      <SummaryLedger
        className="mt-6"
        items={[
          { label: "Módulos concluídos", value: `${concluidos}/${modulos.length}` },
          { label: "Em andamento", value: emAndamento },
          { label: "Progresso geral", value: `${dashboard.progresso_geral_percentual}%` },
        ]}
      />

      <h2 className="text-subtitle mt-10 mb-4">Módulos</h2>
      {modulos.length === 0 ? (
        <p className="surface rounded-lg p-6 text-body text-ink-muted">Nenhum módulo disponível.</p>
      ) : (
        <LearningPath modulos={modulos} />
      )}

      <div className="surface mt-6 flex flex-col gap-3 rounded-lg p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-label text-ink-muted">Encontros e práticas</p>
          <p className="text-body mt-1 text-ink">Tutoria, aplicação e acompanhamento acontecem nos encontros da agenda.</p>
        </div>
        <Link
          href="/agenda"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary-subtle"
        >
          Ver agenda
        </Link>
      </div>
    </AppShell>
  );
}
