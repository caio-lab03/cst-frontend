"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { submeterAvaliacao, type EstadoForm } from "@/lib/acoes";

const inicial: EstadoForm = {};

export function AvaliacaoForm({ moduloId, tentativasRestantes }: { moduloId: number; tentativasRestantes: number }) {
  const [estado, acao] = useActionState(submeterAvaliacao, inicial);

  return (
    <form action={acao} className="flex flex-col gap-5">
      <input type="hidden" name="moduloId" value={moduloId} />
      <p className="text-caption text-ink-muted">Você tem {tentativasRestantes} tentativa(s) restante(s).</p>
      <Campo label="Nota (opcional — deixe em branco para uma avaliação demonstrativa)">
        <input name="nota" type="number" min={0} max={100} step="0.1" className={inputClass} />
      </Campo>
      <Aviso estado={estado} />
      <SubmitButton pendingText="Enviando…" className="w-full sm:w-auto">
        Enviar avaliação
      </SubmitButton>
    </form>
  );
}
