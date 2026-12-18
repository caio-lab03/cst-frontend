import { nomeEstado, type Convite, type Usuario } from "@/lib/dados";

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

const emTreinamento = (u: Usuario) => u.status === "ativo" && (u.perfil === "instrutor" || u.perfil === "facilitador");

/** Média de conclusão dos módulos; null quando não há ninguém para medir. */
export function mediaProgresso(pessoas: Usuario[]): number | null {
  const lista = pessoas.filter(emTreinamento);
  return lista.length ? Math.round(lista.reduce((soma, u) => soma + u.progresso, 0) / lista.length) : null;
}

/** Uma linha por Estado com gente ativa na formação ou convite em aberto; quem não tem Estado fica por último. */
export function progressoPorEstado(usuarios: Usuario[], convites: Convite[]) {
  const pessoas = usuarios.filter((u) => emTreinamento(u) || (u.status === "ativo" && u.perfil === "supervisor"));
  const abertos = convites.filter((c) => c.status === "enviado" || c.status === "aberto");
  const ufs = [...new Set([...pessoas, ...abertos].map((x) => x.estado))];

  return ufs
    .map((uf) => {
      const doEstado = pessoas.filter((u) => u.estado === uf);
      return {
        uf,
        nome: nomeEstado(uf),
        supervisores: doEstado.filter((u) => u.perfil === "supervisor").length,
        instrutores: doEstado.filter((u) => u.perfil === "instrutor").length,
        facilitadores: doEstado.filter((u) => u.perfil === "facilitador").length,
        convites: abertos.filter((c) => c.estado === uf).length,
        progresso: mediaProgresso(doEstado),
      };
    })
    .sort((a, b) => Number(!a.uf) - Number(!b.uf) || a.nome.localeCompare(b.nome, "pt-BR"));
}

/** Uma linha por Supervisor ou Instrutor formador ativo, com as pessoas que ele forma diretamente. */
export function progressoPorEquipe(usuarios: Usuario[]) {
  return usuarios
    .filter((u) => u.status === "ativo" && (u.perfil === "supervisor" || formador(u)))
    .map((responsavel) => {
      const equipe = usuarios.filter((u) => u.responsavelId === responsavel.id && emTreinamento(u));
      return { responsavel, pessoas: equipe.length, progresso: mediaProgresso(equipe) };
    });
}
