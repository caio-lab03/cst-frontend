"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError, api } from "./api";
import { estados } from "./dados";
import { escolaridadeParaApi, municipioUfParaApi, type ConviteApi } from "./mapeamento";
import { perfisBase, perfisCadastroDireto } from "./permissoes";
import { buscarConvite } from "./convites";
import { criarSessao, encerrarSessao, obterSessao, obterToken } from "./sessao";
import { cpfValido, emailValido, formatarCpf } from "./validacao";

export type EstadoForm = {
  erro?: string;
  ok?: string;
  link?: string;
  detalhes?: string[];
};

const txt = (fd: FormData, campo: string) => String(fd.get(campo) ?? "").trim();

/* ------------------------------ Autenticação ------------------------------ */

export async function entrar(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const email = txt(fd, "email").toLowerCase();
  const senha = String(fd.get("senha") ?? "");

  try {
    const { access_token } = await api.post<{ access_token: string }>("/auth/login", { email, senha });
    await criarSessao(access_token);
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
  redirect("/inicio");
}

export async function sair() {
  await encerrarSessao();
  redirect("/login");
}

const MENSAGEM_REDEFINICAO =
  "Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.";

export async function solicitarRedefinicao(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const email = txt(fd, "email").toLowerCase();

  try {
    const resposta = await api.post<{ mensagem: string; token_debug?: string }>("/auth/esqueci-senha", { email });
    if (resposta.token_debug) {
      // E-mail simulado: o link só aparece no console do servidor.
      console.log(`[demo] link de redefinição para ${email}: /redefinir-senha/${resposta.token_debug}`);
    }
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
  return { ok: MENSAGEM_REDEFINICAO };
}

export async function redefinirSenha(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = txt(fd, "token");
  const senha = String(fd.get("senha") ?? "");
  if (senha.length < 6) return { erro: "A senha deve ter ao menos 6 caracteres." };
  if (senha !== String(fd.get("confirmarSenha") ?? "")) return { erro: "As senhas não conferem." };

  try {
    await api.post(`/auth/redefinir-senha/${encodeURIComponent(token)}`, { nova_senha: senha });
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
  redirect("/login?senha=redefinida");
}

/* ------------------------------ Cadastro por convite ------------------------------ */

export type DadosCadastro = {
  telefone: string;
  nascimento: string;
  municipio: string;
  uf: string;
  tempoGraduacao: string;
  tempoExperiencia: string;
  escolaridade?: string;
  graduacao?: string;
  senha: string;
  lgpd: boolean;
};

export async function concluirCadastro(
  token: string,
  d: DadosCadastro,
): Promise<{ erro?: string }> {
  const convite = await buscarConvite(token);
  if (!convite) return { erro: "convite-invalido" };

  const tempoGraduacao = Number(d.tempoGraduacao);
  const tempoExperiencia = Number(d.tempoExperiencia);
  const pedeGraduacao = d.escolaridade === "graduacao" || d.escolaridade === "pos";

  if (
    !d.telefone.trim() ||
    !d.nascimento ||
    !d.municipio.trim() ||
    d.uf.trim().length !== 2 ||
    !(tempoGraduacao >= 0) ||
    !(tempoExperiencia >= 0)
  )
    return { erro: "Preencha todos os campos obrigatórios." };
  if (convite.perfil === "facilitador") {
    if (!d.escolaridade) return { erro: "Selecione a escolaridade." };
    if (pedeGraduacao && !d.graduacao?.trim()) return { erro: "Informe qual graduação." };
  }
  if (d.senha.length < 6) return { erro: "A senha deve ter ao menos 6 caracteres." };
  if (!d.lgpd) return { erro: "É necessário aceitar o termo LGPD." };

  try {
    // Nome, CPF e e-mail travados pelo convite: enviados a partir do próprio
    // convite (buscarConvite), nunca do que o formulário mandar.
    await api.post(`/convite/${encodeURIComponent(token)}/cadastro`, {
      cpf: convite.cpf,
      email: convite.email,
      senha: d.senha,
      aceitou_termo_lgpd: d.lgpd,
      telefone: d.telefone.trim(),
      data_nascimento: d.nascimento,
      municipio_uf: municipioUfParaApi(d.municipio.trim(), d.uf.trim().toUpperCase()),
      tempo_graduacao_anos: tempoGraduacao,
      tempo_experiencia_infantil_anos: tempoExperiencia,
      escolaridade: escolaridadeParaApi(d.escolaridade),
      qual_graduacao: d.graduacao?.trim(),
    });
  } catch (e) {
    if (e instanceof ApiError) {
      if (e.status === 404) return { erro: "convite-invalido" };
      return { erro: e.message };
    }
    throw e;
  }

  revalidatePath("/usuarios", "layout");
  return {};
}

/* ------------------------------ Convites ------------------------------ */

export async function criarConvite(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = await obterToken();
  if (!token) return { erro: "Sessão expirada. Entre novamente." };

  const cpfDigitado = txt(fd, "cpf");
  if (!cpfValido(cpfDigitado)) return { erro: `CPF inválido: ${cpfDigitado || "(vazio)"}.` };

  const estado = txt(fd, "estado");
  if (!(estado in estados)) return { erro: "Selecione o Estado." };

  const responsavelId = txt(fd, "responsavelId");

  try {
    const convite = await api.post<ConviteApi>(
      "/usuarios/convites/novo",
      {
        nome: txt(fd, "nome"),
        email: txt(fd, "email"),
        cpf: formatarCpf(cpfDigitado),
        perfil: txt(fd, "perfil"),
        estado,
        responsavel_id: responsavelId ? Number(responsavelId) : undefined,
      },
      { token },
    );
    revalidatePath("/usuarios/convites");
    return {
      ok: `Convite criado para ${convite.email}. O e-mail com o link seria enviado agora.`,
      link: `/convite/${convite.token}`,
    };
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
}

export async function reenviarConvite(fd: FormData) {
  const token = await obterToken();
  if (!token) return;
  const id = txt(fd, "id");
  if (!id) return;
  try {
    await api.post(`/usuarios/convites/${id}/reenviar`, undefined, { token });
  } catch {
    // Silencioso: a lista revalidada já reflete o estado real do backend.
  }
  revalidatePath("/usuarios/convites");
}

export async function cancelarConvite(fd: FormData) {
  const token = await obterToken();
  if (!token) return;
  const id = txt(fd, "id");
  if (!id) return;
  try {
    await api.post(`/usuarios/convites/${id}/cancelar`, undefined, { token });
  } catch {
    // Silencioso: a lista revalidada já reflete o estado real do backend.
  }
  revalidatePath("/usuarios/convites");
}

/* ------------------------------ Aprovações ------------------------------ */

export async function decidirPendente(fd: FormData) {
  const token = await obterToken();
  if (!token) return;
  const id = txt(fd, "id");
  const decisao = txt(fd, "decisao") === "aprovar" ? "aprovar" : "recusar";
  try {
    await api.post(`/usuarios/${id}/decisao`, { decisao }, { token });
  } catch {
    // Silencioso: a lista revalidada já reflete o estado real do backend.
  }
  revalidatePath("/usuarios", "layout");
}

/* ------------------------------ Importação de convites ------------------------------ */

type ImportarConvitesResponseApi = {
  total_processados: number;
  total_sucesso: number;
  total_erros: number;
  erros: string[];
};

export async function importarCsv(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = await obterToken();
  const sessao = await obterSessao();
  if (!token || !sessao || !perfisBase.includes(sessao.perfil)) return { erro: "Sem permissão para importar." };

  const arquivo = fd.get("arquivo");
  if (!(arquivo instanceof File) || arquivo.size === 0) return { erro: "Selecione um arquivo CSV." };

  const linhas = (await arquivo.text()).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (linhas.length === 0) return { erro: "O arquivo está vazio." };
  const sep = linhas[0].includes(";") ? ";" : ",";
  if (/cpf/i.test(linhas[0])) linhas.shift();

  const perfil = txt(fd, "perfil");
  const estado = txt(fd, "estado");
  if (!(estado in estados)) return { erro: "Selecione o Estado." };
  const responsavelIdTxt = txt(fd, "responsavelId");
  const responsavel_id = responsavelIdTxt ? Number(responsavelIdTxt) : undefined;

  const convitesPayload = linhas.map((linha) => {
    const [nome = "", cpf = "", email = ""] = linha.split(sep).map((c) => c.trim().replace(/^"|"$/g, ""));
    return { nome, cpf: formatarCpf(cpf), email, perfil, estado, responsavel_id };
  });

  try {
    const resultado = await api.post<ImportarConvitesResponseApi>(
      "/usuarios/importar",
      { convites: convitesPayload },
      { token },
    );
    revalidatePath("/usuarios/convites");
    if (resultado.total_sucesso === 0) return { erro: "Nenhum convite foi gerado.", detalhes: resultado.erros };
    return {
      ok: `${resultado.total_sucesso} convite(s) gerado(s) e e-mails enviados (simulado).`,
      detalhes: resultado.erros,
    };
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
}

/* ------------------------------ Perfil ------------------------------ */

export async function atualizarPerfil(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = await obterToken();
  const sessao = await obterSessao();
  if (!token || !sessao) return { erro: "Sessão expirada. Entre novamente." };

  const novaSenha = String(fd.get("novaSenha") ?? "");
  if (novaSenha) {
    if (novaSenha.length < 6) return { erro: "A nova senha deve ter ao menos 6 caracteres." };
    if (novaSenha !== String(fd.get("confirmarSenha") ?? "")) return { erro: "As senhas não conferem." };
  }

  const body: Record<string, unknown> = {
    telefone: txt(fd, "telefone") || undefined,
  };
  if (novaSenha) body.senha = novaSenha;

  // Nome e CPF só o Gestor altera.
  if (sessao.perfil === "gestor") {
    const nome = txt(fd, "nome");
    const cpf = txt(fd, "cpf");
    if (!nome) return { erro: "Informe o nome." };
    if (!cpfValido(cpf)) return { erro: "CPF inválido." };
    body.nome = nome;
    body.cpf = formatarCpf(cpf);
  }

  // Dados próprios de cada perfil (ver docx "Informações para Criação de Perfis de Usuários").
  if (perfisBase.includes(sessao.perfil)) {
    const instituicao = txt(fd, "instituicao");
    const formacao = txt(fd, "formacao");
    if (!instituicao) return { erro: "Informe a instituição." };
    if (!formacao) return { erro: "Informe a formação." };
    body.instituicao = instituicao;
    body.formacao = formacao;
  }

  if (sessao.perfil === "instrutor" || sessao.perfil === "facilitador") {
    const municipio = txt(fd, "municipio");
    const uf = txt(fd, "uf");
    const tempoGraduacao = Number(txt(fd, "tempoGraduacao"));
    const tempoExperiencia = Number(txt(fd, "tempoExperiencia"));
    if (!municipio) return { erro: "Informe o município." };
    if (uf.length !== 2) return { erro: "Informe o estado (UF)." };
    if (!(tempoGraduacao >= 0)) return { erro: "Informe o tempo de graduação." };
    if (!(tempoExperiencia >= 0)) return { erro: "Informe o tempo de experiência." };
    body.municipio_uf = municipioUfParaApi(municipio, uf.toUpperCase());
    body.tempo_graduacao_anos = tempoGraduacao;
    body.tempo_experiencia_infantil_anos = tempoExperiencia;

    if (sessao.perfil === "facilitador") {
      const escolaridade = txt(fd, "escolaridade");
      const graduacao = txt(fd, "graduacao");
      const pedeGraduacao = escolaridade === "graduacao" || escolaridade === "pos";
      if (!escolaridade) return { erro: "Selecione a escolaridade." };
      if (pedeGraduacao && !graduacao) return { erro: "Informe qual graduação." };
      body.escolaridade = escolaridadeParaApi(escolaridade);
      body.qual_graduacao = pedeGraduacao ? graduacao : undefined;
    }
  }

  try {
    await api.patch("/perfil", body, { token });
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
  revalidatePath("/perfil");
  return { ok: "Dados atualizados." };
}

/* ------------------------------ Cadastro administrativo direto ------------------------------ */

/**
 * Cria Gestor/Coordenador/Secretário/Supervisor direto no banco, sem convite
 * por link (projeto-isd.md) — só o Gestor pode. Depende de `POST /usuarios`,
 * endpoint que ainda não existe no backend (CST-main) até a Fase 4 do plano
 * de migração; até lá, esta ação retorna o erro que o backend der (hoje, 404).
 */
export async function criarUsuarioDireto(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = await obterToken();
  const sessao = await obterSessao();
  if (!token || !sessao || sessao.perfil !== "gestor") return { erro: "Sem permissão para cadastrar." };

  const perfil = txt(fd, "perfil");
  if (!perfisCadastroDireto.includes(perfil as (typeof perfisCadastroDireto)[number])) {
    return { erro: "Selecione um perfil válido." };
  }

  // Cada Supervisor responde pela formação de um Estado; os demais perfis atuam no programa todo.
  const estado = txt(fd, "estado");
  if (estado ? !(estado in estados) : perfil === "supervisor") return { erro: "Selecione o Estado do supervisor." };

  const nome = txt(fd, "nome");
  const email = txt(fd, "email");
  const cpf = txt(fd, "cpf");
  const instituicao = txt(fd, "instituicao");
  const formacao = txt(fd, "formacao");
  const senha = String(fd.get("senha") ?? "");

  if (!nome) return { erro: "Informe o nome." };
  if (!emailValido(email)) return { erro: "E-mail inválido." };
  if (!cpfValido(cpf)) return { erro: "CPF inválido." };
  if (!instituicao) return { erro: "Informe a instituição." };
  if (!formacao) return { erro: "Informe a formação." };
  if (senha.length < 6) return { erro: "A senha provisória deve ter ao menos 6 caracteres." };

  try {
    await api.post(
      "/usuarios",
      {
        nome,
        email,
        cpf: formatarCpf(cpf),
        perfil,
        estado: estado || undefined,
        senha,
        telefone: txt(fd, "telefone") || undefined,
        instituicao,
        formacao,
      },
      { token },
    );
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
  revalidatePath("/usuarios");
  return { ok: `${nome} cadastrado(a) com sucesso.` };
}

/* ------------------------------ Avaliações e certificação ------------------------------ */

export async function submeterAvaliacao(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const token = await obterToken();
  if (!token) return { erro: "Sessão expirada. Entre novamente." };

  const moduloId = txt(fd, "moduloId");
  const notaTxt = txt(fd, "nota");
  const body = notaTxt ? { nota: Number(notaTxt) } : {};

  try {
    const r = await api.post<{ mensagem: string }>(`/avaliacoes/${moduloId}/submeter`, body, { token });
    revalidatePath(`/formacao/${moduloId}/avaliacao`);
    revalidatePath("/formacao");
    return { ok: r.mensagem };
  } catch (e) {
    if (e instanceof ApiError) return { erro: e.message };
    throw e;
  }
}

export async function decidirCertificacao(fd: FormData) {
  const token = await obterToken();
  if (!token) return;
  const id = txt(fd, "id");
  const decisao = txt(fd, "decisao") === "aprovar" ? "aprovar" : "recusar";
  try {
    await api.post(`/avaliacoes/certificacoes/${id}/decisao`, { decisao }, { token });
  } catch {
    // Silencioso: a lista revalidada já reflete o estado real do backend.
  }
  revalidatePath("/certificacoes");
}

export async function liberarTentativasTutoria(fd: FormData) {
  const token = await obterToken();
  if (!token) return;
  const usuarioId = txt(fd, "usuarioId");
  const moduloId = txt(fd, "moduloId");
  if (!usuarioId || !moduloId) return;
  try {
    await api.post(`/avaliacoes/${moduloId}/liberar-tutoria/${usuarioId}`, undefined, { token });
  } catch {
    // Silencioso: quem chamou vê o próprio detalhe do usuário revalidado.
  }
  revalidatePath(`/usuarios/${usuarioId}`);
}
