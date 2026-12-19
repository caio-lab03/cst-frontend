"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Usuario } from "@/lib/dados";
import { iniciais, nomeCurto, rotuloPerfil } from "@/lib/nome";

const LABELS: Record<string, string> = {
  inicio: "Início",
  usuarios: "Usuários",
  pendentes: "Aprovações",
  convites: "Convites",
  novo: "Novo",
  importar: "Importar lista",
  legados: "Cadastros antigos",
  perfil: "Meus dados",
  formacao: "Trilha formativa",
  geral: "Módulo",
  avaliacao: "Avaliação",
  quiz: "Quiz",
  agenda: "Agenda",
  materiais: "Materiais",
  certificados: "Certificação",
  certificacoes: "Certificações",
  acessibilidade: "Acessibilidade",
  "termos-de-uso": "Termos de Uso",
  "politica-de-privacidade": "Política de Privacidade",
};

/** Header fixo do desktop: breadcrumbs da rota atual + atalho para o perfil. */
export function Header({ sessao }: { sessao: Usuario }) {
  const pathname = usePathname();
  const segmentos = pathname.split("/").filter(Boolean);
  const migalhas = segmentos.map((seg, i) => ({
    href: "/" + segmentos.slice(0, i + 1).join("/"),
    label: LABELS[seg] ?? (/^\d+$/.test(seg) ? `Nº ${seg}` : "Detalhe"),
    atual: i === segmentos.length - 1,
  }));

  return (
    <header className="surface sticky top-0 z-10 mb-6 hidden items-center justify-between gap-4 rounded-lg px-5 py-3 md:flex">
      <nav aria-label="Caminho" className="text-caption text-ink-muted">
        <ol className="flex items-center gap-1.5">
          {migalhas.map((m, i) => (
            <li key={m.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <span aria-hidden className="text-border">
                  /
                </span>
              )}
              {m.atual ? (
                <span aria-current="page" className="font-semibold text-ink">
                  {m.label}
                </span>
              ) : (
                <Link href={m.href} className="hover:text-ink">
                  {m.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <Link
        href="/perfil"
        className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-background"
      >
        <span
          aria-hidden
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-caption font-semibold text-primary"
        >
          {iniciais(sessao.nome)}
        </span>
        <span className="hidden text-left lg:block">
          <span className="block text-caption font-semibold leading-tight text-ink">{nomeCurto(sessao.nome)}</span>
          <span className="block text-[0.6875rem] leading-tight text-ink-muted">{rotuloPerfil(sessao)}</span>
        </span>
      </Link>
    </header>
  );
}
