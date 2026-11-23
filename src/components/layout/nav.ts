import type { Usuario } from "@/lib/dados";
import { consomeJornadaDeCurso, itensUsuarios } from "@/lib/permissoes";

export type NavItem = { href: string; label: string; subitens?: NavItem[] };

export const navItems: NavItem[] = [
  { href: "/inicio", label: "Início" },
  { href: "/formacao", label: "Formação" },
  { href: "/agenda", label: "Agenda" },
  { href: "/materiais", label: "Materiais" },
  { href: "/certificados", label: "Certificados" },
];

export function itensDeNavegacao(sessao: Usuario): NavItem[] {
  // Formação, Agenda e Materiais são a jornada de curso de quem está sendo
  // formado (Facilitador, e o Instrutor enquanto etapa=formação) — consumo de
  // conteúdo, avaliações e certificado (projeto-isd.md). Os demais perfis são
  // administrativos e não consomem essa trilha — ficam só com Início + Usuários.
  if (!consomeJornadaDeCurso(sessao)) {
    const inicio = navItems.filter((item) => item.href === "/inicio");
    const [usuarios, ...subitens] = itensUsuarios(sessao.perfil);
    return [...inicio, { ...usuarios, subitens }, { href: "/certificacoes", label: "Certificações" }];
  }
  return navItems;
}
