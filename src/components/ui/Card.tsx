import type { HTMLAttributes, ReactNode } from "react";

export function Card({
  children,
  className = "",
  glass = false,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode; glass?: boolean }) {
  return (
    <div
      className={`rounded-2xl p-6 transition-all duration-200 ${glass ? "glass" : "border border-border bg-surface"} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
