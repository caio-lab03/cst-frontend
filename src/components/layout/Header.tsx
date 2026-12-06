"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { perfilLabel, type Usuario } from "@/lib/dados";

const LABELS: Record<string, string> = {
  inicio: "Início",
  usuarios: "Usuários",
  pendentes: "Aprovações",
  convites: "Convites",
  novo: "Novo convite",
  importar: "Importar lista",
  legados: "Cadastros antigos",
  perfil: "Meus dados",
  formacao: "Formação",
  agenda: "Agenda",
  materiais: "Materiais",
};

/** Header fixo do desktop: breadcrumbs da rota atual + atalho para o perfil. */
export function Header({ sessao }: { sessao: Usuario }) {
  const pathname = usePathname();
  const segmentos = pathname.split("/").filter(Boolean);
  const migalhas = segmentos.map((seg, i) => ({
    href: "/" + segmentos.slice(0, i + 1).join("/"),
    label: LABELS[seg] ?? (/^[\w-]{6,}$/.test(seg) ? "Detalhe" : seg),
    atual: i === segmentos.length - 1,
  }));
  const iniciais = sessao.nome
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="surface sticky top-0 z-10 mb-6 hidden items-center justify-between gap-4 rounded-lg px-5 py-3 md:flex">
      <nav aria-label="Caminho" className="flex items-center gap-1.5 text-caption text-ink-muted">
        {migalhas.map((m, i) => (
          <span key={m.href} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-border">/</span>}
            {m.atual ? (
              <span className="font-semibold text-ink">{m.label}</span>
            ) : (
              <Link href={m.href} className="hover:text-ink">
                {m.label}
              </Link>
            )}
          </span>
        ))}
      </nav>
      <Link href="/perfil" className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-white/60">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-caption font-bold text-primary">
          {iniciais}
        </span>
        <span className="hidden text-left lg:block">
          <span className="block text-caption font-semibold leading-tight text-ink">
            {sessao.nome.split(" ")[0]}
          </span>
          <span className="block text-[11px] leading-tight text-ink-muted">{perfilLabel[sessao.perfil]}</span>
        </span>
      </Link>
    </header>
  );
}
