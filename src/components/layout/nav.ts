import type { Usuario } from "@/lib/dados";
import { consomeJornadaDeCurso, itensUsuarios } from "@/lib/permissoes";

export type NavItem = {
  href: string;
  label: string;
  /** Área funcional — vira rótulo de grupo no menu lateral. */
  grupo: string;
  /** Aparece na barra inferior do celular (até 5 itens). */
  mobile?: boolean;
  /** Rótulo curto para a barra inferior. */
  curto?: string;
};

/** Jornada de quem está sendo formado (Facilitador e Instrutor em formação). */
export const navItems: NavItem[] = [
  { href: "/inicio", label: "Painel", grupo: "Visão geral", mobile: true },
  { href: "/formacao", label: "Minha trilha", grupo: "Formação", mobile: true, curto: "Trilha" },
  { href: "/materiais", label: "Materiais didáticos", grupo: "Formação", mobile: true, curto: "Materiais" },
  { href: "/quiz", label: "Quiz", grupo: "Formação" },
  { href: "/agenda", label: "Agenda de encontros", grupo: "Acompanhamento", mobile: true, curto: "Agenda" },
  { href: "/certificados", label: "Certificação", grupo: "Documentos", mobile: true, curto: "Certificado" },
];

// Itens da gestão que entram na barra inferior do celular.
const GESTAO_MOBILE: Record<string, string> = {
  "/usuarios": "Usuários",
  "/usuarios/pendentes": "Aprovações",
  "/usuarios/convites": "Convites",
};

export function itensDeNavegacao(sessao: Usuario): NavItem[] {
  // Formação, Agenda e Materiais são a jornada de quem está sendo formado. Os
  // demais perfis são administrativos e não consomem essa trilha (projeto-isd.md).
  if (consomeJornadaDeCurso(sessao)) return navItems;

  return [
    { href: "/inicio", label: "Painel", grupo: "Visão geral", mobile: true },
    ...itensUsuarios(sessao.perfil).map((item) => ({
      ...item,
      grupo: "Gestão institucional",
      mobile: item.href in GESTAO_MOBILE,
      curto: GESTAO_MOBILE[item.href],
    })),
    { href: "/certificacoes", label: "Certificações", grupo: "Gestão institucional", mobile: true },
    ...(sessao.perfil === "instrutor"
      ? [{ href: "/certificados", label: "Meu certificado", grupo: "Documentos" }]
      : []),
  ];
}

/** Href do item ativo: o mais específico que contém a rota atual ("/usuarios" não acende em "/usuarios/pendentes"). */
export function hrefAtivo(pathname: string, items: NavItem[]): string | undefined {
  return items
    .map((i) => i.href)
    .filter((href) => pathname === href || pathname.startsWith(href + "/"))
    .sort((a, b) => b.length - a.length)[0];
}

/** Agrupa itens consecutivos da mesma área, preservando a ordem. */
export function agruparNavegacao(items: NavItem[]): { grupo: string; itens: NavItem[] }[] {
  const grupos: { grupo: string; itens: NavItem[] }[] = [];
  for (const item of items) {
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.grupo === item.grupo) ultimo.itens.push(item);
    else grupos.push({ grupo: item.grupo, itens: [item] });
  }
  return grupos;
}
