"use client";

import { useState } from "react";
import { Campo, inputClass } from "@/components/ui/Field";
import { perfilLabel } from "@/lib/constantes";
import type { PerfilConvidado } from "@/lib/dados";
import { perfilResponsavel } from "@/lib/permissoes";
import { CampoEstado } from "./CampoEstado";

export type Responsavel = { id: string; nome: string; perfil: string };

/** Perfil, Estado e responsável de um convite (ou de um lote). O responsável acompanha o perfil escolhido. */
export function CamposDestino({
  perfis,
  responsaveis,
  responsavelFixo,
  estadoPadrao,
}: {
  perfis: PerfilConvidado[];
  responsaveis: Responsavel[];
  /** Supervisor e Instrutor convidam sempre sob si mesmos. */
  responsavelFixo: boolean;
  estadoPadrao?: string;
}) {
  const [perfil, setPerfil] = useState<PerfilConvidado>(perfis[0]);
  const perfilDoResponsavel = perfilResponsavel[perfil];
  const opcoes = responsaveis.filter((r) => r.perfil === perfilDoResponsavel);

  return (
    <>
      <Campo label="Perfil">
        <select
          name="perfil"
          value={perfil}
          onChange={(e) => setPerfil(e.target.value as PerfilConvidado)}
          className={inputClass}
        >
          {perfis.map((p) => (
            <option key={p} value={p}>
              {perfilLabel[p]}
            </option>
          ))}
        </select>
      </Campo>
      <CampoEstado padrao={estadoPadrao} />
      {!responsavelFixo && (
        <Campo label={`Responsável (${perfilLabel[perfilDoResponsavel]})`}>
          <select key={perfil} name="responsavelId" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {opcoes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nome}
              </option>
            ))}
          </select>
        </Campo>
      )}
    </>
  );
}
