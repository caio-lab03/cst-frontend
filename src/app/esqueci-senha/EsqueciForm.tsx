"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { solicitarRedefinicao, type EstadoForm } from "@/lib/acoes";

const inicial: EstadoForm = {};

export function EsqueciForm() {
  const [estado, acao] = useActionState(solicitarRedefinicao, inicial);

  return (
    <form action={acao} className="mt-6 flex flex-col gap-5">
      <Campo label="E-mail">
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          placeholder="nome@instituicao.gov.br"
          className={inputClass}
        />
      </Campo>
      <Aviso estado={estado} />
      <SubmitButton pendingText="Enviando…" className="w-full">
        Enviar link
      </SubmitButton>
    </form>
  );
}
