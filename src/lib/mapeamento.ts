/**
 * Conversão entre o contrato do backend (snake_case, IDs numéricos, campos
 * agrupados) e o formato usado nas telas (camelCase, IDs em string).
 *
 * ATENÇÃO: o backend não expõe uma lista de cursos (sem endpoint `/cursos`).
 * O mapeamento curso_id <-> nome abaixo assume a ordem fixa 1 = cursos[0],
 * 2 = cursos[1] (ver `lib/constantes.ts`). Confirmar com o time de backend
 * assim que existir uma fonte real para isso.
 */
import { cursos, type Convite, type EtapaInstrutor, type Perfil, type PerfilConvidado, type StatusConvite, type StatusUsuario, type Usuario } from "./dados";

const cursoIdParaNome: Record<number, string> = { 1: cursos[0], 2: cursos[1] };
const nomeParaCursoId: Record<string, number> = { [cursos[0]]: 1, [cursos[1]]: 2 };

export function cursoIdParaNomeFn(id?: number | null): string {
  if (!id) return cursos[0];
  return cursoIdParaNome[id] ?? cursos[0];
}

export function cursoNomeParaId(nome?: string): number {
  if (!nome) return 1;
  return nomeParaCursoId[nome] ?? 1;
}

const escolaridadeDoBackend: Record<string, string> = { pos_graduacao: "pos" };
const escolaridadeParaBackend: Record<string, string> = { pos: "pos_graduacao" };

export function escolaridadeDaApi(valor?: string | null): string | undefined {
  if (!valor) return undefined;
  return escolaridadeDoBackend[valor] ?? valor;
}

export function escolaridadeParaApi(valor?: string): string | undefined {
  if (!valor) return undefined;
  return escolaridadeParaBackend[valor] ?? valor;
}

function splitMunicipioUf(valor?: string | null): { municipio?: string; uf?: string } {
  if (!valor) return {};
  const idx = valor.lastIndexOf("/");
  if (idx === -1) return { municipio: valor };
  return { municipio: valor.slice(0, idx), uf: valor.slice(idx + 1) };
}

export function municipioUfParaApi(municipio?: string, uf?: string): string | undefined {
  if (!municipio && !uf) return undefined;
  return [municipio, uf].filter(Boolean).join("/");
}

/** Formato cru devolvido pelo backend (`UsuarioResponse`). */
export type UsuarioApi = {
  id: number;
  cpf: string;
  nome: string;
  email: string;
  perfil: Perfil;
  /** Só relevante quando perfil === "instrutor"; ausente = "formador" (ver lib/permissoes.ts). */
  etapa_instrutor?: EtapaInstrutor | null;
  status: StatusUsuario;
  curso_id?: number | null;
  responsavel_id?: number | null;
  responsavel_nome?: string | null;
  telefone?: string | null;
  data_nascimento?: string | null;
  instituicao?: string | null;
  formacao?: string | null;
  municipio_uf?: string | null;
  tempo_graduacao_anos?: number | null;
  tempo_experiencia_infantil_anos?: number | null;
  escolaridade?: string | null;
  qual_graduacao?: string | null;
  aceitou_termo_lgpd?: boolean;
  profissao?: string | null;
  criado_em: string;
};

export function usuarioDaApi(u: UsuarioApi): Usuario {
  const { municipio, uf } = splitMunicipioUf(u.municipio_uf);
  return {
    id: String(u.id),
    nome: u.nome,
    email: u.email,
    cpf: u.cpf,
    perfil: u.perfil,
    etapaInstrutor: u.etapa_instrutor ?? undefined,
    status: u.status,
    curso: cursoIdParaNomeFn(u.curso_id),
    responsavelId: u.responsavel_id != null ? String(u.responsavel_id) : undefined,
    responsavelNome: u.responsavel_nome ?? undefined,
    telefone: u.telefone ?? undefined,
    dataNascimento: u.data_nascimento ?? undefined,
    municipio,
    uf,
    tempoGraduacao: u.tempo_graduacao_anos ?? undefined,
    tempoExperiencia: u.tempo_experiencia_infantil_anos ?? undefined,
    escolaridade: escolaridadeDaApi(u.escolaridade),
    graduacao: u.qual_graduacao ?? undefined,
    instituicao: u.instituicao ?? undefined,
    formacao: u.formacao ?? undefined,
    profissao: u.profissao ?? undefined,
    aceitouLgpd: u.aceitou_termo_lgpd,
    criadoEm: u.criado_em,
  };
}

/** Formato cru devolvido pelo backend (`ConviteResponse`). */
export type ConviteApi = {
  id: number;
  token: string;
  nome: string;
  email: string;
  cpf: string;
  perfil: PerfilConvidado;
  curso_id?: number | null;
  responsavel_id?: number | null;
  criado_por_id?: number | null;
  status: StatusConvite;
  criado_em: string;
  expira_em: string;
  link_cadastro: string;
};

/** Formato cru devolvido por `GET /dashboard/modulos`. */
export type ModuloApi = { id: number; titulo: string; progresso_percentual: number };

/** Formato cru devolvido por `GET /dashboard`. */
export type DashboardApi = {
  modulo_em_andamento?: ModuloApi | null;
  proximo_encontro?: { id: number; titulo: string; data_hora: string; link_acesso?: string | null } | null;
  progresso_geral_percentual: number;
  total_pendencias: number;
  materiais_recentes: { titulo?: string; id?: number }[];
};

export function conviteDaApi(c: ConviteApi): Convite {
  return {
    id: String(c.id),
    token: c.token,
    nome: c.nome,
    email: c.email,
    cpf: c.cpf,
    perfil: c.perfil,
    curso: cursoIdParaNomeFn(c.curso_id),
    responsavelId: c.responsavel_id != null ? String(c.responsavel_id) : undefined,
    criadoPorId: c.criado_por_id != null ? String(c.criado_por_id) : undefined,
    status: c.status,
    criadoEm: c.criado_em,
    expiraEm: c.expira_em,
    linkCadastro: c.link_cadastro,
  };
}
