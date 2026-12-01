"use client";

import { useState } from "react";

export type HistogramDatum = { label: string; value: number };

const W = 480;
const H = 240;
const MARGIN = { top: 28, right: 12, bottom: 34, left: 30 };

function niceTicks(max: number, count = 4): number[] {
  if (max <= 0) return [0, 1];
  const rawStep = max / count;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const residual = rawStep / mag;
  let step = residual > 5 ? 10 * mag : residual > 2 ? 5 * mag : residual > 1 ? 2 * mag : mag;
  step = Math.max(1, Math.round(step));
  const niceMax = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= niceMax + 1e-9; v += step) ticks.push(Math.round(v));
  return ticks;
}

/** Quebra o rótulo em até duas linhas se for longo, mesmo sem espaço (ex: "Coordenador(a)"). */
function wrapLabel(label: string): string[] {
  if (label.length <= 10) return [label];
  if (label.includes(" ")) {
    const mid = Math.floor(label.length / 2);
    let cut = label.lastIndexOf(" ", mid);
    if (cut === -1) cut = label.indexOf(" ", mid);
    if (cut !== -1) return [label.slice(0, cut), label.slice(cut + 1)];
  }
  const parenIdx = label.indexOf("(");
  if (parenIdx > 0) return [label.slice(0, parenIdx), label.slice(parenIdx)];
  const mid = Math.ceil(label.length / 2);
  return [label.slice(0, mid), label.slice(mid)];
}

function roundedTopBarPath(x: number, baseline: number, w: number, height: number, r: number) {
  const top = baseline - height;
  const radius = Math.max(0, Math.min(r, w / 2, height));
  if (radius === 0) return `M${x},${baseline} L${x},${top} L${x + w},${top} L${x + w},${baseline} Z`;
  return `M${x},${baseline}
    L${x},${top + radius}
    Q${x},${top} ${x + radius},${top}
    L${x + w - radius},${top}
    Q${x + w},${top} ${x + w},${top + radius}
    L${x + w},${baseline} Z`;
}

/** Histograma (colunas verticais) com grade, eixo e tooltip ao passar o mouse. */
export function Histogram({
  data,
  color = "var(--color-primary)",
  colorHover = "var(--color-institutional)",
}: {
  data: HistogramDatum[];
  color?: string;
  colorHover?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);

  const plotW = W - MARGIN.left - MARGIN.right;
  const plotH = H - MARGIN.top - MARGIN.bottom;
  const baseline = MARGIN.top + plotH;
  const max = Math.max(1, ...data.map((d) => d.value));
  const ticks = niceTicks(max);
  const niceMax = ticks[ticks.length - 1];

  const bandW = plotW / Math.max(1, data.length);
  const barW = Math.min(56, bandW * 0.56);

  return (
    <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="Gráfico de barras">
        {/* Linhas de grade */}
        {ticks.map((t) => {
          const y = baseline - (t / niceMax) * plotH;
          return (
            <g key={t}>
              <line
                x1={MARGIN.left}
                x2={W - MARGIN.right}
                y1={y}
                y2={y}
                stroke="var(--color-border)"
                strokeWidth={1}
              />
              <text x={MARGIN.left - 8} y={y} textAnchor="end" dominantBaseline="middle" className="fill-ink-muted" fontSize={10}>
                {t}
              </text>
            </g>
          );
        })}

        {/* Barras */}
        {data.map((d, i) => {
          const bandX = MARGIN.left + i * bandW;
          const x = bandX + (bandW - barW) / 2;
          const height = niceMax > 0 ? (d.value / niceMax) * plotH : 0;
          const ativo = hover === i;
          const linhas = wrapLabel(d.label);

          return (
            <g
              key={d.label}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover((h) => (h === i ? null : h))}
              className="cursor-pointer"
            >
              {/* Faixa de hit-test maior que a barra, para facilitar o hover */}
              <rect x={bandX} y={MARGIN.top} width={bandW} height={plotH} fill="transparent" />
              <path
                d={roundedTopBarPath(x, baseline, barW, Math.max(height, height > 0 ? 2 : 0), 6)}
                fill={ativo ? colorHover : color}
                className="transition-colors duration-150"
              />
              <text
                x={x + barW / 2}
                y={baseline - height - 8}
                textAnchor="middle"
                className={ativo ? "fill-ink font-bold" : "fill-ink-muted font-semibold"}
                fontSize={12}
              >
                {d.value}
              </text>
              {linhas.map((linha, li) => (
                <text
                  key={li}
                  x={bandX + bandW / 2}
                  y={baseline + 16 + li * 12}
                  textAnchor="middle"
                  className={ativo ? "fill-ink font-semibold" : "fill-ink-muted"}
                  fontSize={11}
                >
                  {linha}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
