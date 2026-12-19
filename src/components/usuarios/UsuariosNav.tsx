"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function UsuariosNav({ itens }: { itens: { href: string; label: string }[] }) {
  const pathname = usePathname();
  // "/usuarios" só fica ativo na própria rota, para não competir com as subrotas.
  const ativo = (href: string) =>
    href === "/usuarios" ? pathname === href : pathname.startsWith(href);

  return (
    <nav className="mb-6 flex flex-wrap gap-2" aria-label="Usuários">
      {itens.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`rounded-full px-4 py-2 text-caption font-semibold transition-colors ${
            ativo(item.href)
              ? "bg-primary text-on-solid"
              : "bg-surface text-ink-muted hover:text-ink border border-border"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
