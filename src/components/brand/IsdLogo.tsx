import Image from "next/image";

/** Símbolo "S" do Instituto Santos Dumont, recortado de /public/logo-isd.png. */
export function IsdLogoMark({ size = 28 }: { size?: number }) {
  return (
    <Image
      src="/logo-isd-icon.png"
      alt="Instituto Santos Dumont"
      width={196}
      height={246}
      style={{ height: size, width: "auto" }}
    />
  );
}

/** Marca completa (símbolo + wordmark) do Instituto Santos Dumont. */
export function IsdLogo({ height = 32 }: { height?: number }) {
  return (
    <Image
      src="/logo-isd-transparent.png"
      alt="Instituto Santos Dumont — Ensino e Pesquisa"
      width={699}
      height={203}
      style={{ height, width: "auto" }}
      priority
    />
  );
}
