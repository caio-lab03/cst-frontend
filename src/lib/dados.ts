/*
 * Tipos do domínio e utilidades puras. Os dados em si vêm sempre do backend
 * (CST-main, FastAPI) via `lib/api.ts` — ver `lib/mapeamento.ts` para a
 * conversão entre o formato da API (snake_case, IDs numéricos) e o formato
 * usado nas telas (camelCase, IDs em string).
 */
export { estados, nomeEstado, perfilLabel, escolaridades, escolaridadeLabel } from "./constantes";

export type Perfil = "gestor" | "coordenador" | "secretario" | "supervisor" | "instrutor" | "facilitador";
export type PerfilConvidado = "instrutor" | "facilitador";
export type StatusUsuario = "pendente" | "ativo" | "recusado" | "desativado";
export type StatusConvite = "enviado" | "aberto" | "usado" | "expirado" | "cancelado";

/** Só existe quando `perfil === "instrutor"`: primeiro é aluno (formado pelo Supervisor), depois formador dos Facilitadores. */
export type EtapaInstrutor = "formacao" | "formador";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  cpf: string;
  perfil: Perfil;
  etapaInstrutor?: EtapaInstrutor;
  status: StatusUsuario;
  /** UF de vínculo com o programa (não é necessariamente a de residência). */
  estado?: string;
  /** Média de conclusão dos módulos da trilha, de 0 a 100. */
  progresso: number;
  responsavelId?: string;
  responsavelNome?: string;
  telefone?: string;
  dataNascimento?: string;
  municipio?: string;
  uf?: string;
  tempoGraduacao?: number;
  tempoExperiencia?: number;
  escolaridade?: string;
  graduacao?: string;
  instituicao?: string;
  formacao?: string;
  profissao?: string;
  aceitouLgpd?: boolean;
  criadoEm: string;
};

export type Convite = {
  id: string;
  token: string;
  nome: string;
  email: string;
  cpf: string;
  perfil: PerfilConvidado;
  estado?: string;
  responsavelId?: string;
  criadoPorId?: string;
  status: StatusConvite;
  criadoEm: string;
  expiraEm: string;
  linkCadastro: string;
};

export const validadeConviteDias = 7;

export function formatarData(iso?: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}
