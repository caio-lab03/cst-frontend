"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Campo, inputClass } from "@/components/ui/Field";
import { concluirCadastro } from "@/lib/acoes";
import { escolaridades } from "@/lib/constantes";
import type { ConviteValido } from "@/lib/convites";

type Erros = Record<string, string>;

export function CadastroForm({ convite }: { convite: ConviteValido }) {
  const router = useRouter();
  const [erros, setErros] = useState<Erros>({});
  const [escolaridade, setEscolaridade] = useState("");
  const [enviando, setEnviando] = useState(false);
  const ehFacilitador = convite.perfil === "facilitador";
  const pedeGraduacao = escolaridade === "graduacao" || escolaridade === "pos";

  function validar(dados: FormData): Erros {
    const e: Erros = {};
    const texto = (k: string) => String(dados.get(k) ?? "").trim();
    const obrigatorios: [string, string][] = [
      ["telefone", "Informe o telefone."],
      ["nascimento", "Informe a data de nascimento."],
      ["municipio", "Informe o município."],
      ["uf", "Informe o estado."],
      ["tempoGraduacao", "Informe o tempo de graduação."],
      ["tempoExperiencia", "Informe o tempo de experiência."],
    ];
    for (const [campo, msg] of obrigatorios) if (!texto(campo)) e[campo] = msg;

    if (ehFacilitador) {
      if (!texto("escolaridade")) e.escolaridade = "Selecione a escolaridade.";
      else if (pedeGraduacao && !texto("graduacao"))
        e.graduacao = "Informe qual graduação.";
    }

    const senha = String(dados.get("senha") ?? "");
    if (senha.length < 6) e.senha = "A senha deve ter ao menos 6 caracteres.";
    if (senha !== String(dados.get("confirmarSenha") ?? ""))
      e.confirmarSenha = "As senhas não conferem.";
    if (!dados.get("lgpd")) e.lgpd = "É necessário aceitar o termo para continuar.";
    return e;
  }

  async function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const dados = new FormData(ev.currentTarget);
    const e = validar(dados);
    setErros(e);
    if (Object.keys(e).length > 0) return;

    const texto = (k: string) => String(dados.get(k) ?? "").trim();
    setEnviando(true);
    const resultado = await concluirCadastro(convite.token, {
      telefone: texto("telefone"),
      nascimento: texto("nascimento"),
      municipio: texto("municipio"),
      uf: texto("uf"),
      tempoGraduacao: texto("tempoGraduacao"),
      tempoExperiencia: texto("tempoExperiencia"),
      escolaridade: texto("escolaridade"),
      graduacao: texto("graduacao"),
      senha: String(dados.get("senha") ?? ""),
      lgpd: Boolean(dados.get("lgpd")),
    });
    if (!resultado.erro) return router.push("/cadastro/aguardando-aprovacao");

    setEnviando(false);
    if (resultado.erro === "convite-invalido") return router.push("/convite/invalido");
    setErros({ geral: resultado.erro });
  }

  const inv = (campo: string) => (erros[campo] ? true : undefined);

  return (
    <form onSubmit={enviar} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Campo label="Nome completo">
          <input className={inputClass} value={convite.nome} disabled readOnly />
        </Campo>
      </div>
      <Campo label="CPF">
        <input className={inputClass} value={convite.cpf} disabled readOnly />
      </Campo>
      <Campo label="E-mail">
        <input className={inputClass} value={convite.email} disabled readOnly />
      </Campo>

      <Campo label="Telefone" erro={erros.telefone}>
        <input
          name="telefone"
          type="tel"
          placeholder="(00) 00000-0000"
          autoComplete="tel"
          aria-invalid={inv("telefone")}
          className={inputClass}
        />
      </Campo>
      <Campo label="Data de nascimento" erro={erros.nascimento}>
        <input
          name="nascimento"
          type="date"
          autoComplete="bday"
          aria-invalid={inv("nascimento")}
          className={inputClass}
        />
      </Campo>

      <Campo label="Município" erro={erros.municipio}>
        <input
          name="municipio"
          aria-invalid={inv("municipio")}
          className={inputClass}
        />
      </Campo>
      <Campo label="Estado (UF)" erro={erros.uf}>
        <input
          name="uf"
          maxLength={2}
          placeholder="SP"
          aria-invalid={inv("uf")}
          className={`${inputClass} uppercase`}
        />
      </Campo>

      {ehFacilitador && (
        <>
          <Campo label="Escolaridade" erro={erros.escolaridade}>
            <select
              name="escolaridade"
              value={escolaridade}
              onChange={(e) => setEscolaridade(e.target.value)}
              aria-invalid={inv("escolaridade")}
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
            <Campo label="Qual graduação?" erro={erros.graduacao}>
              <input
                name="graduacao"
                aria-invalid={inv("graduacao")}
                className={inputClass}
              />
            </Campo>
          ) : (
            <div className="hidden sm:block" />
          )}
        </>
      )}

      <Campo label="Tempo de graduação (anos)" erro={erros.tempoGraduacao}>
        <input
          name="tempoGraduacao"
          type="number"
          min={0}
          aria-invalid={inv("tempoGraduacao")}
          className={inputClass}
        />
      </Campo>
      <Campo
        label="Tempo de experiência com desenvolvimento infantil (anos)"
        erro={erros.tempoExperiencia}
      >
        <input
          name="tempoExperiencia"
          type="number"
          min={0}
          aria-invalid={inv("tempoExperiencia")}
          className={inputClass}
        />
      </Campo>

      <Campo label="Senha" erro={erros.senha}>
        <input
          name="senha"
          type="password"
          autoComplete="new-password"
          aria-invalid={inv("senha")}
          className={inputClass}
        />
      </Campo>
      <Campo label="Confirmar senha" erro={erros.confirmarSenha}>
        <input
          name="confirmarSenha"
          type="password"
          autoComplete="new-password"
          aria-invalid={inv("confirmarSenha")}
          className={inputClass}
        />
      </Campo>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label className="flex items-start gap-3 text-caption text-ink">
          <input name="lgpd" type="checkbox" className="mt-0.5 h-4 w-4 accent-primary" />
          <span>
            Li e aceito o tratamento dos meus dados pessoais conforme a LGPD, a{" "}
            <a href="/politica-de-privacidade" className="font-semibold text-primary">
              Política de Privacidade
            </a>{" "}
            e os{" "}
            <a href="/termos-de-uso" className="font-semibold text-primary">
              Termos de Uso
            </a>
            .
          </span>
        </label>
        {erros.lgpd && <span className="text-caption text-danger">{erros.lgpd}</span>}
      </div>

      {erros.geral && (
        <p role="alert" className="text-caption text-danger sm:col-span-2">
          {erros.geral}
        </p>
      )}

      <Button type="submit" className="w-full sm:col-span-2" disabled={enviando}>
        {enviando ? "Enviando…" : "Enviar cadastro"}
      </Button>
    </form>
  );
}
