"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { CampoEstado } from "@/components/usuarios/CampoEstado";
import { criarUsuarioDireto, type EstadoForm } from "@/lib/acoes";
import { perfilLabel } from "@/lib/dados";
import { perfisCadastroDireto } from "@/lib/permissoes";

const inicial: EstadoForm = {};

export function NovoAdminForm() {
  const [estado, acao] = useActionState(criarUsuarioDireto, inicial);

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
      <Campo label="Telefone">
        <input name="telefone" type="tel" placeholder="(00) 00000-0000" className={inputClass} />
      </Campo>
      <Campo label="Perfil">
        <select name="perfil" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Selecione
          </option>
          {perfisCadastroDireto.map((p) => (
            <option key={p} value={p}>
              {perfilLabel[p]}
            </option>
          ))}
        </select>
      </Campo>

      <CampoEstado label="Estado (obrigatório para supervisor)" required={false} />
      <Campo label="Instituição">
        <input name="instituicao" required className={inputClass} />
      </Campo>
      <Campo label="Formação">
        <input name="formacao" required className={inputClass} />
      </Campo>

      <Campo label="Senha provisória">
        <input name="senha" type="password" required minLength={6} autoComplete="new-password" className={inputClass} />
      </Campo>

      <div className="sm:col-span-2">
        <Aviso estado={estado} />
      </div>
      <SubmitButton pendingText="Cadastrando…" className="w-full sm:col-span-2">
        Cadastrar
      </SubmitButton>
    </form>
  );
}
