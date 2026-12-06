"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { iconByHref } from "./icons";
import { navItems, type NavItem } from "./nav";

export function MobileTabBar({ items = navItems }: { items?: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav className="surface-raised fixed inset-x-0 bottom-0 z-20 flex items-center justify-around rounded-none px-2 py-2 md:hidden">
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        const Icon = iconByHref[item.href];
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] ${
              active ? "font-bold text-primary" : "text-ink-muted"
            }`}
          >
            {Icon && <Icon className="h-5 w-5" />}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
