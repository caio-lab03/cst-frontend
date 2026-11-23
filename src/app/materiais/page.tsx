import { AppShell } from "@/components/layout/AppShell";
import { AreaFacilitador } from "@/components/ui/AreaFacilitador";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { inputClass } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { formatarData } from "@/lib/dados";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Materiais — CST",
};

type MaterialApi = {
  id: number;
  titulo: string;
  tipo: "guia" | "video" | "atividade";
  url_acesso: string;
  data_publicacao: string;
  modulo_associado_id?: number | null;
};

const tipos: { value: MaterialApi["tipo"] | ""; label: string }[] = [
  { value: "", label: "Todos" },
  { value: "guia", label: "Guias" },
  { value: "video", label: "Vídeos" },
  { value: "atividade", label: "Atividades" },
];

const tipoBadge: Record<MaterialApi["tipo"], { label: string; tone: "primary" | "success" | "warning" }> = {
  guia: { label: "Guia", tone: "primary" },
  video: { label: "Vídeo", tone: "warning" },
  atividade: { label: "Atividade", tone: "success" },
};

export default async function MateriaisPage({
  searchParams,
}: {
  searchParams: Promise<{ busca?: string; tipo?: string }>;
}) {
  const sessao = await exigirSessao();

  if (!consomeJornadaDeCurso(sessao)) {
    return (
      <AppShell>
        <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
          Biblioteca
        </p>
        <h1 className="text-section-title mt-1">Materiais da formação</h1>
        <AreaFacilitador titulo="A biblioteca de materiais" />
      </AppShell>
    );
  }

  const { busca = "", tipo = "" } = await searchParams;
  const token = await obterToken();
  const materiais = await api.get<MaterialApi[]>("/materiais", {
    token: token ?? undefined,
    query: { busca: busca || undefined, tipo: tipo || undefined },
  });

  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Biblioteca
      </p>
      <h1 className="text-section-title mt-1">Materiais da formação</h1>
      <p className="text-body mt-1 text-ink-muted">
        Encontre guias, vídeos, atividades e materiais complementares.
      </p>

      <form className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          name="busca"
          type="search"
          defaultValue={busca}
          placeholder="Buscar por título"
          className={`${inputClass} flex-1`}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-[#546af0] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3d52d6]"
        >
          Buscar materiais
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {tipos.map((t) => (
          <a
            key={t.value}
            href={`/materiais?${new URLSearchParams({ ...(busca ? { busca } : {}), ...(t.value ? { tipo: t.value } : {}) })}`}
            className={`rounded-full px-4 py-2 text-caption font-semibold transition-colors ${
              tipo === t.value
                ? "bg-[#546af0] text-white"
                : "border border-border text-ink-muted hover:bg-[#e5e9fd]"
            }`}
          >
            {t.label}
          </a>
        ))}
      </div>

      <h2 className="text-subtitle mt-10">
        {busca || tipo ? "Resultado da busca" : "Materiais recentes"}
      </h2>
      {materiais.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-border p-6">
          <p className="text-body text-ink-muted">Nenhum material disponível.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {materiais.map((m) => (
            <Card key={m.id} glass className="transition-shadow hover:shadow-[0_12px_40px_rgba(30,39,73,0.12)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-body font-semibold text-ink">{m.titulo}</h3>
                <Badge tone={tipoBadge[m.tipo].tone}>{tipoBadge[m.tipo].label}</Badge>
              </div>
              <p className="text-caption mt-2 text-ink-muted">
                Publicado em {formatarData(m.data_publicacao)}
              </p>
              <a
                href={m.url_acesso}
                target="_blank"
                rel="noreferrer"
                className="text-caption mt-4 inline-block font-semibold text-primary"
              >
                Acessar material →
              </a>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#546af0] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-body font-semibold">Não encontrou o material?</p>
          <p className="text-caption text-white/80">
            Consulte o módulo correspondente ou entre em contato com a tutoria.
          </p>
        </div>
        <a
          href="/agenda"
          className="inline-flex items-center justify-center rounded-xl bg-[#41ac42] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#358f37]"
        >
          Falar com tutoria
        </a>
      </div>
    </AppShell>
  );
}
