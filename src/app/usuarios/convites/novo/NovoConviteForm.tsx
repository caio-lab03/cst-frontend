"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { CamposDestino, type Responsavel } from "@/components/usuarios/CamposDestino";
import { criarConvite, type EstadoForm } from "@/lib/acoes";
import type { PerfilConvidado } from "@/lib/dados";

const inicial: EstadoForm = {};

export function NovoConviteForm({
  perfis,
  responsaveis,
  responsavelFixo,
  estadoPadrao,
}: {
  perfis: PerfilConvidado[];
  responsaveis: Responsavel[];
  responsavelFixo: boolean;
  estadoPadrao?: string;
}) {
  const [estado, acao] = useActionState(criarConvite, inicial);

  return (
    <form action={acao} className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Campo label="Nome completo">
          <input name="nome" required className={inputClass} />
        </Campo>
      </div>
      <Campo label="E-mail">
        <input name="email" type="email" required className={inputClass} />
      </Campo>
      <Campo label="CPF">
        <input name="cpf" required inputMode="numeric" placeholder="000.000.000-00" className={inputClass} />
      </Campo>

      <CamposDestino
        perfis={perfis}
        responsaveis={responsaveis}
        responsavelFixo={responsavelFixo}
        estadoPadrao={estadoPadrao}
      />

      <div className="sm:col-span-2">
        <Aviso estado={estado} />
      </div>
      <SubmitButton pendingText="Gerando convite…" className="w-full sm:col-span-2">
        Gerar convite
      </SubmitButton>
    </form>
  );
}
