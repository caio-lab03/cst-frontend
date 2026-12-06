type Tone = "primary" | "success";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary",
  success: "bg-stamp-success",
};

export function ProgressBar({
  percentual,
  tone = "primary",
  label = "Progresso",
  trackClassName = "bg-[#e7e7e2]",
}: {
  percentual: number;
  tone?: Tone;
  label?: string;
  trackClassName?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percentual));
  return (
    <div
      className={`h-1.5 w-full overflow-hidden rounded-full ${trackClassName}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`h-full rounded-full ${toneClasses[tone]}`} style={{ width: `${clamped}%` }} />
    </div>
  );
}
