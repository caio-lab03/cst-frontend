"use client";

import { useState } from "react";
import { Campo, inputClass } from "@/components/ui/Field";
import { cursos, perfilLabel } from "@/lib/constantes";
import type { PerfilConvidado } from "@/lib/dados";

export type Responsavel = { id: string; nome: string; perfil: string };

/** Perfil, curso e responsável de um convite (ou de um lote). O responsável acompanha o perfil escolhido. */
export function CamposDestino({
  perfis,
  responsaveis,
  responsavelFixo,
}: {
  perfis: PerfilConvidado[];
  responsaveis: Responsavel[];
  /** Instrutor convida sempre sob si mesmo. */
  responsavelFixo: boolean;
}) {
  const [perfil, setPerfil] = useState<PerfilConvidado>(perfis[0]);
  const perfilDoResponsavel = perfil === "instrutor" ? "coordenador" : "instrutor";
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
      <Campo label="Curso">
        <select name="curso" className={inputClass} defaultValue={cursos[0]}>
          {cursos.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Campo>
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
