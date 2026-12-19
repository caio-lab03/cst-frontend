"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { iconByHref } from "./icons";
import { hrefAtivo, navItems, type NavItem } from "./nav";

/** Barra inferior do celular: só os itens marcados como prioritários para o perfil. */
export function MobileTabBar({ items = navItems }: { items?: NavItem[] }) {
  const pathname = usePathname();
  const prioritarios = items.filter((i) => i.mobile);
  const ativo = hrefAtivo(pathname, items);

  return (
    <nav
      aria-label="Navegação principal"
      className="surface-raised fixed inset-x-0 bottom-0 z-20 rounded-none border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex items-stretch justify-around">
        {prioritarios.map((item) => {
          const atual = item.href === ativo;
          const Icon = iconByHref[item.href];
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={atual ? "page" : undefined}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[0.6875rem] ${
                  atual ? "font-semibold text-primary" : "text-ink-muted"
                }`}
              >
                {atual && <span aria-hidden className="absolute inset-x-4 top-0 h-[3px] rounded-b-full bg-primary" />}
                {Icon && <Icon className="h-5 w-5" />}
                {item.curto ?? item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
