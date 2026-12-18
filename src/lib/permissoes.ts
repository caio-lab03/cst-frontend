/*
 * Helpers de UI. A autorização de verdade (quem vê/aprova/convida quem)
 * é aplicada pelo backend (CST-main) em cada endpoint — estas funções só
 * decidem o que mostrar na interface (itens de menu, opções de formulário),
 * nunca são a fronteira de segurança.
 */
import type { Convite, EtapaInstrutor, Perfil, PerfilConvidado, Usuario } from "./dados";

/*
 * Modelo de 6 perfis (ver projeto-isd.md, raiz do projeto). O Instrutor tem
 * duas etapas (campo `etapaInstrutor`, só existe quando perfil === "instrutor"):
 * "formacao" = ainda é aluno formado pelo Supervisor (consome a trilha de
 * curso, como o Facilitador); "formador" = já certificado, forma e gerencia
 * Facilitadores (perfil administrativo). O backend ainda não envia esse
 * campo — por isso todo lugar aqui trata `etapaInstrutor` ausente/undefined
 * como "formador", que é o comportamento 100% equivalente ao do Instrutor
 * único que existe hoje. Nunca checar `!== "formador"` (isso inverteria o
 * padrão e trataria todo Instrutor hoje existente como aluno).
 */
export const perfisGestao: Perfil[] = ["gestor", "coordenador", "secretario", "supervisor", "instrutor"];
export const perfisBase: Perfil[] = ["gestor", "coordenador", "secretario"];

const veTodos = (p: Perfil) => p === "gestor" || p === "coordenador" || p === "secretario";

/** true se o perfil consome a trilha de curso (Formação/Agenda/Materiais) como aluno. */
export function consomeJornadaDeCurso(sessao: Pick<Usuario, "perfil" | "etapaInstrutor">): boolean {
  if (sessao.perfil === "facilitador") return true;
  if (sessao.perfil === "instrutor") return sessao.etapaInstrutor === "formacao";
  return false;
}

/** Cada um convida o perfil logo abaixo, dentro do seu escopo. */
export function perfisConvidaveis(perfil: Perfil, etapaInstrutor?: EtapaInstrutor): PerfilConvidado[] {
  if (veTodos(perfil)) return ["instrutor", "facilitador"];
  if (perfil === "supervisor") return ["instrutor"];
  if (perfil === "instrutor" && etapaInstrutor !== "formacao") return ["facilitador"];
  return [];
}

/** Perfil que deve ser o responsável de cada perfil convidado. */
export const perfilResponsavel: Record<PerfilConvidado, Perfil> = {
  instrutor: "supervisor",
  facilitador: "instrutor",
};

/** Quem pode aparecer como responsável por um convite: Supervisor ou Instrutor já formador. */
export function podeSerResponsavel(u: Usuario): boolean {
  return Object.values(perfilResponsavel).includes(u.perfil) && !consomeJornadaDeCurso(u);
}

/** Perfis criados direto no banco pelo Gestor, sem convite por link (projeto-isd.md). */
export const perfisCadastroDireto: Perfil[] = ["gestor", "coordenador", "secretario", "supervisor"];

export function convitePodeSerReenviado(c: Convite): boolean {
  return c.status === "enviado" || c.status === "aberto" || c.status === "expirado";
}

export function convitePodeSerCancelado(c: Convite): boolean {
  return c.status === "enviado" || c.status === "aberto" || c.status === "expirado";
}

export function itensUsuarios(perfil: Perfil): { href: string; label: string }[] {
  const itens = [
    { href: "/usuarios", label: "Usuários" },
    { href: "/usuarios/pendentes", label: "Aprovações" },
    { href: "/usuarios/convites", label: "Convites" },
  ];
  if (perfisBase.includes(perfil)) {
    itens.push(
      { href: "/usuarios/importar", label: "Importar lista" },
      { href: "/usuarios/legados", label: "Cadastros antigos" },
    );
  }
  if (perfil === "gestor") {
    itens.push({ href: "/usuarios/novo", label: "Novo administrador" });
  }
  return itens;
}
