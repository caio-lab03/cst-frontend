type Tone = "success" | "warning" | "danger";

const toneClasses: Record<Tone, { bg: string; dot: string }> = {
  success: { bg: "bg-success-subtle", dot: "bg-success" },
  warning: { bg: "bg-warning-subtle", dot: "bg-warning" },
  danger: { bg: "bg-danger-subtle", dot: "bg-danger" },
};

export function StatusBanner({
  tone,
  title,
  description,
}: {
  tone: Tone;
  title: string;
  description: string;
}) {
  const classes = toneClasses[tone];
  return (
    <div className={`flex items-start gap-3 rounded-xl px-4 py-3 ${classes.bg}`}>
      <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${classes.dot}`} />
      <div>
        <p className="text-body font-semibold text-ink">{title}</p>
        <p className="text-caption text-ink-muted">{description}</p>
      </div>
    </div>
  );
}
