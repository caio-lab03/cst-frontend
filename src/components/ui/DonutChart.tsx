"use client";

import { useState } from "react";

export type DonutDatum = { label: string; value: number; color: string };

const SIZE = 160;
const CENTER = SIZE / 2;
const RADIUS = 58;
const STROKE = 22;
const GAP_PX = 3;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Gráfico de rosca (donut) com legenda, total central e destaque ao passar o mouse. */
export function DonutChart({ data, totalLabel = "Total" }: { data: DonutDatum[]; totalLabel?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((acc, d) => acc + d.value, 0);

  let acumulado = 0;
  const segmentos = data.map((d, i) => {
    const fracao = total > 0 ? d.value / total : 0;
    const comprimentoBruto = fracao * CIRCUMFERENCE;
    const comprimento = Math.max(0, comprimentoBruto - (fracao > 0 ? GAP_PX : 0));
    const offset = -(acumulado * CIRCUMFERENCE);
    acumulado += fracao;
    return { ...d, index: i, comprimento, offset, fracao };
  });

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label="Gráfico de rosca">
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="var(--color-background)" strokeWidth={STROKE} />
          <g transform={`rotate(-90 ${CENTER} ${CENTER})`}>
            {/* segmento vazio com ponta arredondada ainda pinta um ponto — não desenhar */}
            {segmentos.filter((s) => s.comprimento > 0).map((s) => (
              <circle
                key={s.label}
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke={s.color}
                strokeWidth={hover === s.index ? STROKE + 4 : STROKE}
                strokeLinecap="round"
                strokeDasharray={`${s.comprimento} ${CIRCUMFERENCE - s.comprimento}`}
                strokeDashoffset={s.offset}
                className="cursor-pointer transition-all duration-150"
                opacity={hover === null || hover === s.index ? 1 : 0.35}
                onMouseEnter={() => setHover(s.index)}
                onMouseLeave={() => setHover((h) => (h === s.index ? null : h))}
              />
            ))}
          </g>
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl tabular-nums text-ink">
            {hover !== null ? data[hover].value : total}
          </span>
          <span className="text-[0.6875rem] text-ink-muted">
            {hover !== null ? data[hover].label : totalLabel}
          </span>
        </div>
      </div>

      <ul className="flex min-w-[min(14rem,100%)] flex-1 flex-col gap-2">
        {data.map((d, i) => {
          const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
          return (
            <li
              key={d.label}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover((h) => (h === i ? null : h))}
              className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors ${
                hover === i ? "bg-background" : ""
              }`}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
              <span className="flex-1 text-caption text-ink">{d.label}</span>
              <span className="font-mono text-caption tabular-nums text-ink">{d.value}</span>
              <span className="w-10 text-right font-mono text-[0.6875rem] tabular-nums text-ink-muted">{pct}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
