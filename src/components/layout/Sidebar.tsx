"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sair } from "@/lib/acoes";
import type { Usuario } from "@/lib/dados";
import { iniciais, nomeCurto, rotuloPerfil } from "@/lib/nome";
import { iconByHref, IconChevronsLeft, IconLogout } from "./icons";
import { agruparNavegacao, hrefAtivo, navItems, type NavItem } from "./nav";

export function Sidebar({ sessao, items = navItems }: { sessao: Usuario; items?: NavItem[] }) {
  const pathname = usePathname();
  const [recolhida, setRecolhida] = useState(false);
  const ativo = hrefAtivo(pathname, items);

  const linkBase = `relative flex min-h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors ${
    recolhida ? "justify-center px-0" : ""
  }`;

  return (
    <aside
      className={`surface-raised sticky top-0 hidden h-screen shrink-0 flex-col rounded-none border-y-0 border-l-0 transition-[width] duration-200 md:flex ${
        recolhida ? "w-20" : "w-64"
      }`}
    >
      <div className={`flex items-center px-5 py-5 ${recolhida ? "justify-center px-0" : ""}`}>
        {recolhida ? (
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-subtle font-mono text-xs font-medium text-primary">
            CST
          </span>
        ) : (
          <Image
            src="/logo-cuidadores.png"
            alt="Programa Treinamento de Habilidades para Cuidadores"
            width={724}
            height={490}
            className="h-9 w-auto"
            priority
          />
        )}
      </div>

      <nav aria-label="Navegação principal" className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-4">
        {agruparNavegacao(items).map(({ grupo, itens }) => (
          <div key={grupo}>
            {!recolhida && <p className="text-label mb-1.5 px-3 text-ink-muted">{grupo}</p>}
            <ul className="flex flex-col gap-0.5">
              {itens.map((item) => {
                const atual = item.href === ativo;
                const Icon = iconByHref[item.href];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={recolhida ? item.label : undefined}
                      aria-current={atual ? "page" : undefined}
                      className={`${linkBase} ${
                        atual
                          ? "bg-primary-subtle font-semibold text-primary"
                          : "text-ink-muted hover:bg-background hover:text-ink"
                      }`}
                    >
                      {atual && <span aria-hidden className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-primary" />}
                      {Icon && <Icon />}
                      {recolhida ? <span className="sr-only">{item.label}</span> : item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={() => setRecolhida((v) => !v)}
          aria-label={recolhida ? "Expandir menu" : "Recolher menu"}
          aria-expanded={!recolhida}
          className={`mb-1 flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-caption text-ink-muted transition-colors hover:bg-background hover:text-ink ${
            recolhida ? "justify-center px-0" : ""
          }`}
        >
          <IconChevronsLeft className={`h-4 w-4 transition-transform ${recolhida ? "rotate-180" : ""}`} />
          {!recolhida && "Recolher menu"}
        </button>

        <Link
          href="/perfil"
          className={`flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-background ${recolhida ? "justify-center" : ""}`}
        >
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-caption font-semibold text-primary"
          >
            {iniciais(sessao.nome)}
          </span>
          {recolhida ? (
            <span className="sr-only">Meus dados</span>
          ) : (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-ink">{nomeCurto(sessao.nome)}</span>
              <span className="block truncate text-caption text-ink-muted">{rotuloPerfil(sessao)}</span>
            </span>
          )}
        </Link>
        <form action={sair} className="mt-1">
          <button
            type="submit"
            aria-label="Sair"
            className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm text-ink-muted transition-colors hover:bg-background hover:text-stamp-danger ${
              recolhida ? "justify-center px-0" : ""
            }`}
          >
            <IconLogout />
            {!recolhida && "Sair"}
          </button>
        </form>
      </div>
    </aside>
  );
}
