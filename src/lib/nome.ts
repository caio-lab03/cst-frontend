import { perfilLabel, type Usuario } from "./dados";

/** Rótulo do perfil, distinguindo as duas etapas do Instrutor (etapa ausente = formador). */
export function rotuloPerfil(sessao: Pick<Usuario, "perfil" | "etapaInstrutor">): string {
  if (sessao.perfil !== "instrutor") return perfilLabel[sessao.perfil];
  return sessao.etapaInstrutor === "formacao" ? "Instrutor(a) em formação" : "Instrutor(a) formador(a)";
}

// Títulos acadêmicos/profissionais não contam como nome para iniciais e nome curto.
const TITULOS = /^(dr|dra|prof|profa|sr|sra|me|ma)\.?$/i;

function partes(nome: string): string[] {
  return nome.trim().split(/\s+/).filter((p) => !TITULOS.test(p));
}

/** "Dr. Roberto Mendes" → "RM". */
export function iniciais(nome: string): string {
  const p = partes(nome);
  if (p.length === 0) return "";
  const primeira = p[0][0];
  const ultima = p.length > 1 ? p[p.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

/** "Dr. Roberto Mendes da Silva" → "Roberto Silva". */
export function nomeCurto(nome: string): string {
  const p = partes(nome);
  if (p.length <= 2) return p.join(" ");
  return `${p[0]} ${p[p.length - 1]}`;
}
