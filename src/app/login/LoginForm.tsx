"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { entrar, type EstadoForm } from "@/lib/acoes";

const inicial: EstadoForm = {};

export function LoginForm() {
  const [estado, acao] = useActionState(entrar, inicial);

  return (
    <form action={acao} className="mt-4 flex flex-col gap-5">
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

      <Campo label="Senha">
        <input
          name="senha"
          type="password"
          required
          autoComplete="current-password"
          className={inputClass}
        />
      </Campo>

      <Link href="/esqueci-senha" className="text-caption font-semibold text-primary">
        Esqueci minha senha
      </Link>

      <Aviso estado={estado} />

      <SubmitButton pendingText="Entrando…" className="w-full">
        Entrar
      </SubmitButton>
    </form>
  );
}
