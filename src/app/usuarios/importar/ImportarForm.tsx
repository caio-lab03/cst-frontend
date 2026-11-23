"use client";

import { useActionState } from "react";
import { Aviso } from "@/components/ui/Aviso";
import { Campo, inputClass } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { CamposDestino, type Responsavel } from "@/components/usuarios/CamposDestino";
import { importarCsv, type EstadoForm } from "@/lib/acoes";

const inicial: EstadoForm = {};

export function ImportarForm({ responsaveis }: { responsaveis: Responsavel[] }) {
  const [estado, acao] = useActionState(importarCsv, inicial);

  return (
    <form action={acao} className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Campo label="Arquivo CSV (nome, CPF, e-mail)">
          <input name="arquivo" type="file" accept=".csv,text/csv" required className={inputClass} />
        </Campo>
        <p className="text-caption mt-2 text-ink-muted">
          Uma pessoa por linha, separada por vírgula ou ponto e vírgula. A linha de cabeçalho é opcional.
        </p>
      </div>

      <CamposDestino
        perfis={["instrutor", "facilitador"]}
        responsaveis={responsaveis}
        responsavelFixo={false}
      />

      <div className="sm:col-span-2">
        <Aviso estado={estado} />
      </div>
      <SubmitButton pendingText="Importando…" className="w-full sm:col-span-2">
        Importar e gerar convites
      </SubmitButton>
    </form>
  );
}
