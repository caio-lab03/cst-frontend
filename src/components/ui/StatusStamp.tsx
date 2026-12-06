"use client";

import { useState } from "react";
import type { Situacao, StampTone } from "@/lib/status";

const toneClasses: Record<StampTone, string> = {
  neutral: "border-stamp-neutral text-stamp-neutral",
  info: "border-stamp-info text-stamp-info",
  warning: "border-stamp-warning text-stamp-warning",
  success: "border-stamp-success text-stamp-success",
  danger: "border-stamp-danger text-stamp-danger",
};

/** Carimbo de situação: borda e texto na mesma cor, fundo transparente, texto sempre presente. */
export function StatusStamp({ situacao }: { situacao: Situacao }) {
  // Anima só quando a situação muda depois de montado — não em toda carga de página.
  const [anterior, setAnterior] = useState(situacao.label);
  const [mudou, setMudou] = useState(false);
  if (situacao.label !== anterior) {
    setAnterior(situacao.label);
    setMudou(true);
  }

  return (
    <span
      onAnimationEnd={() => setMudou(false)}
      className={`text-label inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border-[1.5px] bg-transparent px-2 py-0.5 ${toneClasses[situacao.tone]} ${mudou ? "stamp" : ""}`}
    >
      {situacao.label}
    </span>
  );
}
