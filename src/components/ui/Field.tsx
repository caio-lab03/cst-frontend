import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-body outline-none transition-shadow focus:border-primary focus:ring-4 focus:ring-primary-subtle disabled:cursor-not-allowed disabled:bg-background disabled:text-ink-muted aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger-subtle";

export function Campo({
  label,
  erro,
  children,
}: {
  label: string;
  erro?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-caption font-semibold text-ink">{label}</span>
      {children}
      {erro && <span className="text-caption text-danger">{erro}</span>}
    </label>
  );
}
