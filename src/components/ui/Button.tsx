import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "neutral" | "danger";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-on-solid hover:bg-primary-hover focus-visible:ring-warning",
  outline:
    "bg-surface text-primary border border-primary hover:bg-primary-subtle focus-visible:ring-warning",
  neutral:
    "bg-ink text-on-solid hover:bg-ink-hover focus-visible:ring-warning",
  danger:
    "bg-danger text-on-solid hover:bg-danger-hover focus-visible:ring-warning",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none";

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
