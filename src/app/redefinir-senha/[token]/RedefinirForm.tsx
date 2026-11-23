"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { redefinirSenha, type EstadoForm } from "@/lib/acoes";

const inicial: EstadoForm = {};

export function RedefinirForm({ token }: { token: string }) {
  const [estado, acao] = useActionState(redefinirSenha, inicial);

  return (
    <form action={acao} className="mt-6 flex flex-col gap-5">
      <input type="hidden" name="token" value={token} />
      <Campo label="Nova senha">
        <input
          name="senha"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          className={inputClass}
        />
      </Campo>
      <Campo label="Confirmar nova senha">
        <input
          name="confirmarSenha"
          type="password"
          required
          autoComplete="new-password"
          className={inputClass}
        />
      </Campo>
      <Aviso estado={estado} />
      <SubmitButton pendingText="Salvando…" className="w-full">
        Redefinir senha
      </SubmitButton>
    </form>
  );
}
