import type { Convite, Usuario } from "@/lib/dados";

/** Situação de cada solicitação de certificação, como vem de /avaliacoes/certificacoes/pendentes. */
export type CertificacaoPendente = { status: "aguardando_aprovacao" | "aguardando_validacao" };

/** Etapa ausente conta como formador (ver permissoes.ts). */
export const emFormacao = (u: Usuario) => u.perfil === "instrutor" && u.etapaInstrutor === "formacao";
export const formador = (u: Usuario) => u.perfil === "instrutor" && u.etapaInstrutor !== "formacao";

/**
 * Números do painel calculados das listas reais da API (não existe agregação no backend).
 * `usuarios` já vem recortado pelo escopo do usuário logado.
 */
export function indicadores(
  usuarios: Usuario[],
  convites: Convite[],
  certificacoes: CertificacaoPendente[],
) {
  const ativos = usuarios.filter((u) => u.status === "ativo");
  const pendentes = usuarios.filter((u) => u.status === "pendente");
  const conta = (lista: Usuario[], f: (u: Usuario) => boolean) => lista.filter(f).length;

  return {
    participantesAtivos: ativos.length,
    supervisores: conta(ativos, (u) => u.perfil === "supervisor"),
    instrutoresEmFormacao: conta(ativos, emFormacao),
    instrutoresFormadores: conta(ativos, formador),
    facilitadores: conta(ativos, (u) => u.perfil === "facilitador"),
    gestao: conta(ativos, (u) => u.perfil === "gestor" || u.perfil === "coordenador" || u.perfil === "secretario"),
    pendentes: {
      total: pendentes.length,
      gestao: conta(pendentes, (u) => u.perfil === "gestor" || u.perfil === "coordenador" || u.perfil === "secretario"),
      supervisores: conta(pendentes, (u) => u.perfil === "supervisor"),
      instrutores: conta(pendentes, (u) => u.perfil === "instrutor"),
      facilitadores: conta(pendentes, (u) => u.perfil === "facilitador"),
    },
    convitesAguardandoCadastro: convites.filter((c) => c.status === "enviado" || c.status === "aberto").length,
    certificacoesPrimeiraInstancia: certificacoes.filter((c) => c.status === "aguardando_aprovacao").length,
    certificacoesValidacao: certificacoes.filter((c) => c.status === "aguardando_validacao").length,
  };
}
