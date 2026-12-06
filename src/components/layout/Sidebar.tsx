"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sair } from "@/lib/acoes";
import { perfilLabel } from "@/lib/dados";
import type { Usuario } from "@/lib/dados";
import { iconByHref, IconChevronsLeft, IconLogout } from "./icons";
import { navItems, type NavItem } from "./nav";

export function Sidebar({ sessao, items = navItems }: { sessao: Usuario; items?: NavItem[] }) {
  const pathname = usePathname();
  const [recolhida, setRecolhida] = useState(false);
  const iniciais = sessao.nome
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  const linkBase = `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
    recolhida ? "justify-center px-0" : ""
  }`;
  const linkTone = (ativo: boolean) =>
    ativo ? "bg-primary-subtle font-semibold text-primary" : "text-ink-muted hover:bg-white/60 hover:text-ink";

  return (
    <aside
      className={`surface-raised sticky top-0 hidden h-screen shrink-0 flex-col rounded-none transition-[width] duration-200 md:flex ${
        recolhida ? "w-20" : "w-64"
      }`}
    >
      <div className={`flex items-center gap-2 px-6 py-5 ${recolhida ? "justify-center px-0" : ""}`}>
        {recolhida ? (
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-subtle text-sm font-bold text-primary">
            CST
          </span>
        ) : (
          <Image
            src="/logo-cuidadores.png"
            alt="Programa Treinamento de Habilidades para Cuidadores"
            width={724}
            height={490}
            style={{ height: 36, width: "auto" }}
            priority
          />
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = iconByHref[item.href];
          return (
            <div key={item.href}>
              <Link href={item.href} title={recolhida ? item.label : undefined} className={`${linkBase} ${linkTone(active)}`}>
                {Icon && <Icon />}
                {!recolhida && item.label}
              </Link>
              {!recolhida && item.subitens && item.subitens.length > 0 && (
                <div className="mt-1 mb-1 flex flex-col gap-1">
                  {item.subitens.map((sub) => {
                    const subAtivo =
                      sub.href === item.href ? pathname === sub.href : pathname.startsWith(sub.href);
                    const SubIcon = iconByHref[sub.href];
                    return (
                      <Link key={sub.href} href={sub.href} className={`${linkBase} ${linkTone(subAtivo)}`}>
                        {SubIcon && <SubIcon />}
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-[rgba(30,39,73,0.08)] p-3">
        <button
          type="button"
          onClick={() => setRecolhida((v) => !v)}
          title={recolhida ? "Expandir menu" : "Recolher menu"}
          className={`mb-1 flex w-full items-center gap-3 rounded-md px-3 py-2 text-caption text-ink-muted transition-colors hover:bg-white/60 hover:text-ink ${
            recolhida ? "justify-center px-0" : ""
          }`}
        >
          <IconChevronsLeft className={`h-4 w-4 transition-transform ${recolhida ? "rotate-180" : ""}`} />
          {!recolhida && "Recolher menu"}
        </button>

        <Link href="/perfil" className={`flex items-center gap-3 rounded-md p-2 hover:bg-white/60 ${recolhida ? "justify-center" : ""}`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-caption font-bold text-primary">
            {iniciais}
          </span>
          {!recolhida && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-ink">{sessao.nome}</span>
              <span className="block truncate text-caption text-ink-muted">{perfilLabel[sessao.perfil]}</span>
            </span>
          )}
        </Link>
        <form action={sair} className="mt-2">
          <button
            type="submit"
            title={recolhida ? "Sair" : undefined}
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-white/60 hover:text-danger ${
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
