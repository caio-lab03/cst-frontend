import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "neutral" | "danger" | "warning";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-[#1829c9] focus-visible:ring-warning",
  outline:
    "bg-surface text-primary border border-primary hover:bg-primary-subtle focus-visible:ring-warning",
  neutral:
    "bg-ink text-white hover:bg-[#141a33] focus-visible:ring-warning",
  danger:
    "bg-danger text-white hover:bg-[#b42a39] focus-visible:ring-warning",
  warning:
    "bg-warning text-ink hover:bg-[#6570d6] hover:text-white focus-visible:ring-institutional",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none disabled:hover:translate-y-0";

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & { href: string };

export function Button({
  variant = "primary",
  children,
  className = "",
  href,
  ...rest
}: ButtonProps | LinkProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
