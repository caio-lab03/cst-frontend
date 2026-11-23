type Tone = "primary" | "success" | "warning" | "danger" | "institutional" | "ink";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary-subtle text-primary",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-institutional",
  danger: "bg-danger-subtle text-danger",
  institutional: "bg-institutional text-white",
  ink: "bg-ink text-white",
};

export function Badge({
  tone = "primary",
  children,
}: {
  tone?: Tone;
  children: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-caption font-semibold uppercase tracking-wide ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
