"use client";

import { useActionState, useState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { atualizarPerfil, type EstadoForm } from "@/lib/acoes";
import { escolaridades } from "@/lib/constantes";
import type { Perfil } from "@/lib/dados";

const inicial: EstadoForm = {};

export function PerfilForm({
  nome,
  cpf,
  email,
  telefone,
  perfil,
  podeEditarNomeCpf,
  instituicao,
  formacao,
  municipio,
  uf,
  tempoGraduacao,
  tempoExperiencia,
  escolaridade,
  graduacao,
}: {
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  perfil: Perfil;
  podeEditarNomeCpf: boolean;
  instituicao?: string;
  formacao?: string;
  municipio?: string;
  uf?: string;
  tempoGraduacao?: number;
  tempoExperiencia?: number;
  escolaridade?: string;
  graduacao?: string;
}) {
  const [estado, acao] = useActionState(atualizarPerfil, inicial);
  const [escolaridadeSel, setEscolaridadeSel] = useState(escolaridade ?? "");
  const pedeGraduacao = escolaridadeSel === "graduacao" || escolaridadeSel === "pos";

  const ehBase = perfil === "gestor" || perfil === "coordenador";
  const ehCampo = perfil === "instrutor" || perfil === "facilitador";
  const ehFacilitador = perfil === "facilitador";

  return (
    <form action={acao} className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Campo label="Nome completo">
          <input name="nome" defaultValue={nome} disabled={!podeEditarNomeCpf} className={inputClass} />
        </Campo>
      </div>
      <Campo label="CPF">
        <input name="cpf" defaultValue={cpf} disabled={!podeEditarNomeCpf} className={inputClass} />
      </Campo>
      <Campo label="E-mail">
        <input defaultValue={email} disabled className={inputClass} />
      </Campo>
      <div className="sm:col-span-2">
        <Campo label="Telefone">
          <input name="telefone" type="tel" defaultValue={telefone} autoComplete="tel" className={inputClass} />
        </Campo>
      </div>
      {!podeEditarNomeCpf && (
        <p className="text-caption text-ink-muted sm:col-span-2">
          Nome e CPF só podem ser alterados pelo Gestor geral.
        </p>
      )}

      {ehBase && (
        <>
          <h2 className="text-subtitle mt-4 sm:col-span-2">Dados institucionais</h2>
          <Campo label="Instituição">
            <input name="instituicao" defaultValue={instituicao} className={inputClass} />
          </Campo>
          <Campo label="Formação">
            <input name="formacao" defaultValue={formacao} className={inputClass} />
          </Campo>
        </>
      )}

      {ehCampo && (
        <>
          <h2 className="text-subtitle mt-4 sm:col-span-2">Dados de atuação</h2>
          <Campo label="Município">
            <input name="municipio" defaultValue={municipio} className={inputClass} />
          </Campo>
          <Campo label="Estado (UF)">
            <input
              name="uf"
              maxLength={2}
              defaultValue={uf}
              placeholder="SP"
              className={`${inputClass} uppercase`}
            />
          </Campo>
          <Campo label="Tempo de graduação (anos)">
            <input
              name="tempoGraduacao"
              type="number"
              min={0}
              defaultValue={tempoGraduacao}
              className={inputClass}
            />
          </Campo>
          <Campo label="Tempo de experiência com desenvolvimento infantil (anos)">
            <input
              name="tempoExperiencia"
              type="number"
              min={0}
              defaultValue={tempoExperiencia}
              className={inputClass}
            />
          </Campo>

          {ehFacilitador && (
            <>
              <Campo label="Escolaridade">
                <select
                  name="escolaridade"
                  value={escolaridadeSel}
                  onChange={(e) => setEscolaridadeSel(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Selecione</option>
                  {escolaridades.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Campo>
              {pedeGraduacao ? (
                <Campo label="Qual graduação?">
                  <input name="graduacao" defaultValue={graduacao} className={inputClass} />
                </Campo>
              ) : (
                <div className="hidden sm:block" />
              )}
            </>
          )}
        </>
      )}

      <h2 className="text-subtitle mt-4 sm:col-span-2">Alterar senha</h2>
      <p className="text-caption text-ink-muted sm:col-span-2">
        Deixe em branco para manter a senha atual.
      </p>
      <Campo label="Nova senha">
        <input name="novaSenha" type="password" autoComplete="new-password" className={inputClass} />
      </Campo>
      <Campo label="Confirmar nova senha">
        <input name="confirmarSenha" type="password" autoComplete="new-password" className={inputClass} />
      </Campo>

      <div className="sm:col-span-2">
        <Aviso estado={estado} />
      </div>
      <SubmitButton pendingText="Salvando…" className="w-full sm:col-span-2">
        Salvar alterações
      </SubmitButton>
    </form>
  );
}
