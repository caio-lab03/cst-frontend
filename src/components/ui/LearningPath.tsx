import Link from "next/link";
import type { ModuloApi } from "@/lib/mapeamento";
import { situacaoModulo } from "@/lib/status";
import { ProgressBar } from "./ProgressBar";
import { StatusStamp } from "./StatusStamp";

/**
 * Trilha formativa sequencial. Só usa o que a API expõe (id, título, progresso);
 * não há pré-requisitos no backend, então nenhum módulo é mostrado como bloqueado.
 */
export function LearningPath({ modulos }: { modulos: ModuloApi[] }) {
  const atual = modulos.find((m) => m.progresso_percentual < 100)?.id;

  return (
    <ol className="surface rounded-lg">
      {modulos.map((m, i) => {
        const concluido = m.progresso_percentual >= 100;
        const ehAtual = m.id === atual;
        const ultimo = i === modulos.length - 1;
        return (
          <li
            key={m.id}
            aria-current={ehAtual ? "step" : undefined}
            className={`relative flex gap-4 px-5 py-5 sm:px-6 ${ultimo ? "" : "border-b border-border"} ${
              ehAtual ? "bg-primary-subtle/40" : ""
            }`}
          >
            {ehAtual && <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-primary" />}
            <span
              aria-hidden
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] font-mono text-sm tabular-nums ${
                concluido
                  ? "border-stamp-success bg-stamp-success text-on-solid"
                  : ehAtual
                    ? "border-primary text-primary"
                    : "border-border text-ink-muted"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  {ehAtual && <p className="text-label text-primary">Módulo atual</p>}
                  <Link
                    href={`/formacao/${m.id}/geral`}
                    className="text-body font-semibold text-ink underline-offset-2 hover:underline"
                  >
                    {m.titulo}
                  </Link>
                </div>
                <StatusStamp situacao={situacaoModulo(m.progresso_percentual)} />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="max-w-md flex-1">
                  <ProgressBar
                    percentual={m.progresso_percentual}
                    tone={concluido ? "success" : "primary"}
                    label={`Progresso em ${m.titulo}`}
                  />
                </div>
                <span className="font-mono text-caption tabular-nums text-ink-muted">
                  {m.progresso_percentual}%
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
