import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { MobileTabBar } from "@/components/layout/NavLinks";
import { itensDeNavegacao } from "@/components/layout/nav";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { api } from "@/lib/api";
import type { ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";

export const metadata = {
  title: "Módulo — CST",
};

export default async function AulaPage({
  params,
}: {
  params: Promise<{ moduloId: string; aulaId: string }>;
}) {
  const { moduloId } = await params;
  const sessao = await exigirSessao();
  if (!consomeJornadaDeCurso(sessao)) redirect("/nao-autorizado");
  const token = await obterToken();
  const modulos = await api.get<ModuloApi[]>("/dashboard/modulos", { token: token ?? undefined });

  const indice = modulos.findIndex((m) => String(m.id) === moduloId);
  if (indice === -1) notFound();
  const modulo = modulos[indice];
  const anterior = modulos[indice - 1];
  const proximo = modulos[indice + 1];

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col gap-8 bg-ink px-6 py-6 text-white md:w-72 md:shrink-0 md:py-8">
        <div className="self-start rounded-xl bg-white px-3 py-2">
          <Image
            src="/logo-cuidadores.png"
            alt="Programa Treinamento de Habilidades para Cuidadores"
            width={724}
            height={490}
            style={{ height: 48, width: "auto" }}
          />
        </div>

        <div>
          <p className="text-caption font-semibold uppercase tracking-wide text-white/60">
            Módulo
          </p>
          <h1 className="text-subtitle mt-1">{modulo.titulo}</h1>
          <div className="mt-3">
            <ProgressBar percentual={modulo.progresso_percentual} trackClassName="bg-white/15" />
          </div>
          <p className="text-caption mt-1 text-white/70">{modulo.progresso_percentual}% concluído</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          <p className="text-caption mb-2 text-white/60">Todos os módulos</p>
          {modulos.map((m) => (
            <Link
              key={m.id}
              href={`/formacao/${m.id}/geral`}
              className={`rounded-xl px-3 py-2 text-caption transition-colors ${
                m.id === modulo.id ? "bg-white/15 font-semibold text-white" : "text-white/70 hover:bg-white/10"
              }`}
            >
              {m.titulo}
            </Link>
          ))}
        </nav>

        <Button
          href="/formacao"
          variant="outline"
          className="border-white/30 bg-transparent text-white hover:bg-white/10"
        >
          Voltar à formação
        </Button>
      </aside>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8 pb-28 md:pb-8">
        <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">Módulo</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h2 className="text-section-title">{modulo.titulo}</h2>
          <Badge tone={modulo.progresso_percentual >= 100 ? "success" : "warning"}>
            {modulo.progresso_percentual >= 100 ? "Concluído" : "Em andamento"}
          </Badge>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
          <p className="text-body text-ink-muted">
            O conteúdo detalhado das aulas deste módulo ainda não está disponível pela API da
            plataforma. Assim que o backend expuser o conteúdo por aula, esta tela passa a exibir
            vídeo, objetivos e materiais de apoio aqui.
          </p>
        </div>

        <Button href={`/formacao/${modulo.id}/avaliacao`} className="mt-6">
          Fazer avaliação do módulo
        </Button>

        <div className="mt-8 flex items-center justify-between gap-3">
          {anterior ? (
            <Button href={`/formacao/${anterior.id}/geral`} variant="outline">
              ← {anterior.titulo}
            </Button>
          ) : (
            <Button href="/formacao" variant="outline">
              Voltar à formação
            </Button>
          )}
          {proximo && <Button href={`/formacao/${proximo.id}/geral`}>{proximo.titulo} →</Button>}
        </div>
      </main>

      <MobileTabBar items={itensDeNavegacao(sessao)} />
    </div>
  );
}
