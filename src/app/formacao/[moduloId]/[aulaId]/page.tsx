import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { MobileTabBar } from "@/components/layout/NavLinks";
import { itensDeNavegacao } from "@/components/layout/nav";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatusStamp } from "@/components/ui/StatusStamp";
import { api } from "@/lib/api";
import type { ModuloApi } from "@/lib/mapeamento";
import { consomeJornadaDeCurso } from "@/lib/permissoes";
import { exigirSessao, obterToken } from "@/lib/sessao";
import { situacaoModulo } from "@/lib/status";

export const metadata = {
  title: "Módulo — CST",
};

const numero = (i: number) => String(i + 1).padStart(2, "0");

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
      <aside className="surface-raised flex flex-col gap-6 border-y-0 border-l-0 px-5 py-6 md:sticky md:top-0 md:h-screen md:w-72 md:shrink-0 md:py-8">
        <Link href="/formacao" className="self-start">
          <Image
            src="/logo-cuidadores.png"
            alt="Programa Treinamento de Habilidades para Cuidadores — voltar à trilha"
            width={724}
            height={490}
            className="h-10 w-auto"
          />
        </Link>

        <nav aria-label="Módulos da trilha" className="hidden flex-1 flex-col md:flex">
          <p className="text-label mb-2 text-ink-muted">Trilha formativa</p>
          <ol className="flex flex-col gap-0.5">
            {modulos.map((m, i) => {
              const atual = m.id === modulo.id;
              return (
                <li key={m.id}>
                  <Link
                    href={`/formacao/${m.id}/geral`}
                    aria-current={atual ? "page" : undefined}
                    className={`flex gap-3 rounded-md px-3 py-2 text-caption transition-colors ${
                      atual ? "bg-primary-subtle font-semibold text-primary" : "text-ink-muted hover:bg-background hover:text-ink"
                    }`}
                  >
                    <span className="font-mono tabular-nums">{numero(i)}</span>
                    <span className="min-w-0">{m.titulo}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <Link href="/formacao" className="text-caption font-semibold text-primary underline-offset-2 hover:underline">
          Voltar à trilha
        </Link>
      </aside>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8 pb-28 md:pb-12">
        <header>
          <p className="text-label text-ink-muted">
            Módulo <span className="font-mono tabular-nums">{numero(indice)}</span> de{" "}
            <span className="font-mono tabular-nums">{numero(modulos.length - 1)}</span>
          </p>
          <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-section-title max-w-2xl">{modulo.titulo}</h1>
            <StatusStamp situacao={situacaoModulo(modulo.progresso_percentual)} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="max-w-sm flex-1">
              <ProgressBar percentual={modulo.progresso_percentual} label={`Progresso em ${modulo.titulo}`} />
            </div>
            <span className="font-mono text-caption tabular-nums text-ink-muted">{modulo.progresso_percentual}%</span>
          </div>
        </header>

        <section aria-labelledby="conteudo" className="mt-8 border-t border-border pt-6">
          <h2 id="conteudo" className="text-subtitle">
            Conteúdo do módulo
          </h2>
          <p className="text-body mt-2 text-ink-muted">
            O conteúdo das unidades (textos, vídeos e materiais de apoio) ainda não é disponibilizado pela API da
            plataforma. Quando estiver disponível, ele aparece aqui.
          </p>
        </section>

        <section aria-labelledby="avaliacao" className="mt-8 border-t border-border pt-6">
          <h2 id="avaliacao" className="text-subtitle">
            Avaliação do módulo
          </h2>
          <p className="text-body mt-2 text-ink-muted">Nota mínima de 70% para aprovação, com até 3 tentativas.</p>
          <Button href={`/formacao/${modulo.id}/avaliacao`} className="mt-4">
            Ir para a avaliação
          </Button>
        </section>

        <nav aria-label="Navegação entre módulos" className="mt-10 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {anterior ? (
            <Link href={`/formacao/${anterior.id}/geral`} className="surface rounded-lg p-4 transition-colors hover:bg-background">
              <span className="text-label block text-ink-muted">Módulo anterior</span>
              <span className="text-caption mt-1 block font-semibold text-ink">{anterior.titulo}</span>
            </Link>
          ) : (
            <span />
          )}
          {proximo && (
            <Link
              href={`/formacao/${proximo.id}/geral`}
              className="surface rounded-lg p-4 text-right transition-colors hover:bg-background"
            >
              <span className="text-label block text-ink-muted">Próximo módulo</span>
              <span className="text-caption mt-1 block font-semibold text-ink">{proximo.titulo}</span>
            </Link>
          )}
        </nav>
      </main>

      <MobileTabBar items={itensDeNavegacao(sessao)} />
    </div>
  );
}
