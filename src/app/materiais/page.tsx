import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { AreaFacilitador } from "@/components/ui/AreaFacilitador";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/ui/Field";
import { api } from "@/lib/api";
import { formatarData } from "@/lib/dados";
import type { ModuloApi } from "@/lib/mapeamento";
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

const tipoLabel: Record<MaterialApi["tipo"], string> = {
  guia: "Guia",
  video: "Vídeo",
  atividade: "Atividade",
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
        <h1 className="text-section-title">Materiais da formação</h1>
        <AreaFacilitador titulo="A biblioteca de materiais" />
      </AppShell>
    );
  }

  const { busca = "", tipo = "" } = await searchParams;
  const token = await obterToken();
  const [materiais, modulos] = await Promise.all([
    api.get<MaterialApi[]>("/materiais", {
      token: token ?? undefined,
      query: { busca: busca || undefined, tipo: tipo || undefined },
    }),
    api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined }),
  ]);
  const ordemDoModulo = new Map(modulos.map((m, i) => [m.id, { numero: i + 1, titulo: m.titulo }]));

  return (
    <AppShell>
      <h1 className="text-section-title">Biblioteca de materiais</h1>
      <p className="text-body mt-1 text-ink-muted">Guias, vídeos e atividades de apoio à trilha formativa.</p>

      <form role="search" className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="busca" className="sr-only">
          Buscar material por título
        </label>
        <input
          id="busca"
          name="busca"
          type="search"
          defaultValue={busca}
          placeholder="Buscar por título"
          className={`${inputClass} flex-1`}
        />
        {tipo && <input type="hidden" name="tipo" value={tipo} />}
        <Button type="submit">Buscar</Button>
      </form>

      <nav aria-label="Filtrar por tipo" className="mt-4 flex flex-wrap gap-1 border-b border-border">
        {tipos.map((t) => {
          const ativo = tipo === t.value;
          return (
            <Link
              key={t.value}
              href={`/materiais?${new URLSearchParams({ ...(busca ? { busca } : {}), ...(t.value ? { tipo: t.value } : {}) })}`}
              aria-current={ativo ? "page" : undefined}
              className={`-mb-px border-b-2 px-3 py-2 text-caption font-semibold transition-colors ${
                ativo ? "border-primary text-primary" : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-6 mb-3 text-caption text-ink-muted">
        <span className="font-mono tabular-nums">{materiais.length}</span>{" "}
        {materiais.length === 1 ? "material" : "materiais"}
        {busca && (
          <>
            {" "}
            para “{busca}”
          </>
        )}
      </p>

      {materiais.length === 0 ? (
        <p className="surface rounded-lg p-6 text-body text-ink-muted">Nenhum material encontrado.</p>
      ) : (
        <ul className="surface divide-y divide-border rounded-lg">
          {materiais.map((m) => {
            const modulo = m.modulo_associado_id ? ordemDoModulo.get(m.modulo_associado_id) : undefined;
            return (
              <li key={m.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
                <div className="min-w-0 flex-1">
                  <p className="text-body font-semibold text-ink">{m.titulo}</p>
                  <p className="text-caption mt-0.5 text-ink-muted">
                    <span className="text-label">{tipoLabel[m.tipo]}</span>
                    {modulo && (
                      <>
                        {" · "}
                        Módulo <span className="font-mono tabular-nums">{String(modulo.numero).padStart(2, "0")}</span>
                      </>
                    )}
                    {" · "}
                    <span className="font-mono tabular-nums">{formatarData(m.data_publicacao)}</span>
                  </p>
                </div>
                <a
                  href={m.url_acesso}
                  target="_blank"
                  rel="noreferrer"
                  className="text-caption shrink-0 font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Abrir material<span className="sr-only"> {m.titulo} (abre em nova aba)</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}

      <p className="text-caption mt-8 text-ink-muted">
        Não encontrou o que precisa? Consulte o módulo correspondente ou leve a dúvida a um{" "}
        <Link href="/agenda" className="font-semibold text-primary underline-offset-2 hover:underline">
          encontro de tutoria
        </Link>
        .
      </p>
    </AppShell>
  );
}
