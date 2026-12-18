// Constantes puras, seguras para componentes cliente (não importam a base de dados).
import type { Perfil } from "./dados";

export const estados: Record<string, string> = {
  AC: "Acre",
  AL: "Alagoas",
  AP: "Amapá",
  AM: "Amazonas",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MT: "Mato Grosso",
  MS: "Mato Grosso do Sul",
  MG: "Minas Gerais",
  PA: "Pará",
  PB: "Paraíba",
  PR: "Paraná",
  PE: "Pernambuco",
  PI: "Piauí",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RS: "Rio Grande do Sul",
  RO: "Rondônia",
  RR: "Roraima",
  SC: "Santa Catarina",
  SP: "São Paulo",
  SE: "Sergipe",
  TO: "Tocantins",
};

/** Nome do Estado a partir da UF; cadastros antigos podem não ter. */
export const nomeEstado = (uf?: string) => (uf && estados[uf]) || "Não informado";

export const perfilLabel: Record<Perfil, string> = {
  gestor: "Gestor(a) geral",
  coordenador: "Coordenador(a)",
  secretario: "Secretário(a)",
  supervisor: "Supervisor(a)",
  instrutor: "Instrutor(a)",
  facilitador: "Facilitador(a)",
};

export const escolaridades = [
  { value: "fundamental", label: "Ensino fundamental" },
  { value: "medio", label: "Ensino médio" },
  { value: "graduacao", label: "Graduação" },
  { value: "pos", label: "Pós-graduação" },
];

export const escolaridadeLabel: Record<string, string> = Object.fromEntries(
  escolaridades.map((e) => [e.value, e.label]),
);
