import Image from "next/image";

export function OfficialBrandBadge({
  caption,
  title,
  tone = "surface",
  logoSrc,
  logoWidth = 150,
  logoHeight = 97,
}: {
  caption: string;
  title?: string;
  tone?: "surface" | "ink";
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
}) {
  const containerClasses = tone === "surface" ? "bg-surface" : "bg-ink";
  const captionClasses =
    tone === "surface" ? "text-ink-muted" : "text-white/60";
  const titleClasses = tone === "surface" ? "text-ink" : "text-white";

  return (
    <div className={`inline-flex flex-col rounded-md px-4 py-2 ${containerClasses}`}>
      <span className={`text-[0.625rem] font-semibold uppercase tracking-wide ${captionClasses}`}>
        {caption}
      </span>
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={title ?? caption}
          width={logoWidth}
          height={logoHeight}
          className="mt-1 h-auto w-full max-w-[150px] object-contain"
        />
      ) : (
        <span className={`text-sm font-bold ${titleClasses}`}>{title}</span>
      )}
    </div>
  );
}
