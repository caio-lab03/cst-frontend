type Tone = "primary" | "success";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary",
  success: "bg-success",
};

export function ProgressBar({
  percentual,
  tone = "primary",
  trackClassName = "bg-primary-subtle",
}: {
  percentual: number;
  tone?: Tone;
  trackClassName?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percentual));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full ${trackClassName}`}>
      <div
        className={`h-full rounded-full ${toneClasses[tone]}`}
        style={{ width: `${clamped}%` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}
