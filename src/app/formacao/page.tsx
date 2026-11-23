import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { AreaFacilitador } from "@/components/ui/AreaFacilitador";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { api } from "@/lib/api";
import type { DashboardApi, ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Formação — CST",
};

function statusDoModulo(progresso: number): { label: string; tone: "success" | "warning" | "primary" } {
  if (progresso >= 100) return { label: "Concluído", tone: "success" };
  if (progresso > 0) return { label: "Em andamento", tone: "warning" };
  return { label: "Não iniciado", tone: "primary" };
}

export default async function FormacaoPage() {
  const sessao = await exigirSessao();

  if (!consomeJornadaDeCurso(sessao)) {
    return (
      <AppShell>
        <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
          Minha formação
        </p>
        <h1 className="text-section-title mt-1">Treinamento de Habilidades para Cuidadores</h1>
        <AreaFacilitador titulo="A formação" />
      </AppShell>
    );
  }

  const token = await obterToken();
  const [modulos, dashboard] = await Promise.all([
    api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined }),
    api.get<DashboardApi>("/dashboard", { token: token ?? undefined }),
  ]);

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Minha formação
      </p>
      <h1 className="text-section-title mt-1">Treinamento de Habilidades para Cuidadores</h1>
      <p className="text-body mt-1 text-ink-muted">
        Avance no seu ritmo e acompanhe cada etapa da jornada.
      </p>

      <Card glass className="mt-6 bg-[#e5e9fd]">
        <p className="text-caption font-semibold uppercase tracking-wide text-[#546af0]">
          Progresso geral
        </p>
        <div className="mt-3 flex items-center gap-4">
          <span className="text-2xl font-bold">{dashboard.progresso_geral_percentual}%</span>
          <div className="flex-1">
            <ProgressBar percentual={dashboard.progresso_geral_percentual} />
          </div>
        </div>
      </Card>

      <h2 className="text-subtitle mt-10">Módulos da formação</h2>
      {modulos.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-border bg-surface p-6">
          <p className="text-body text-ink-muted">Nenhum módulo disponível ainda.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {modulos.map((m) => {
            const status = statusDoModulo(m.progresso_percentual);
            return (
              <Link key={m.id} href={`/formacao/${m.id}/geral`}>
                <Card glass className="h-full transition-shadow hover:shadow-[0_12px_40px_rgba(30,39,73,0.12)]">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-body font-semibold text-ink">{m.titulo}</h3>
                    <Badge tone={status.tone}>{status.label}</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1">
                      <ProgressBar percentual={m.progresso_percentual} />
                    </div>
                    <span className="text-caption font-semibold text-ink-muted">
                      {m.progresso_percentual}%
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex overflow-hidden rounded-2xl border border-border bg-surface">
        <span className="w-1.5 shrink-0 bg-[#41ac42]" />
        <div className="p-6">
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Encontros e práticas
          </p>
          <p className="text-body mt-2 text-ink-muted">
            Tutoria, aplicação e acompanhamento. Consulte agenda, registros e devolutivas.
          </p>
          <a
            href="/agenda"
            className="mt-4 inline-flex items-center justify-center rounded-xl border border-[#546af0] bg-surface px-5 py-3 text-sm font-semibold text-[#546af0] transition-colors hover:bg-[#e5e9fd]"
          >
            Ir para a agenda
          </a>
        </div>
      </div>
    </AppShell>
  );
}
