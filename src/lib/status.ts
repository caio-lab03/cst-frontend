import type { StatusConvite, StatusUsuario } from "./dados";

/**
 * Catálogo único de situações → carimbo (rótulo + tom). Só mapeia estados que
 * o backend realmente devolve; o que for derivado (módulo, encontro) vem de
 * dados reais (progresso, datas), nunca de valor inventado.
 */
export type StampTone = "neutral" | "info" | "warning" | "success" | "danger";
export type Situacao = { label: string; tone: StampTone };

export type StatusCertificacao = "aguardando_aprovacao" | "aguardando_validacao" | "emitido" | "recusado";

export function situacaoUsuario(status: StatusUsuario): Situacao {
  switch (status) {
    case "pendente":
      return { label: "Aguardando aprovação", tone: "warning" };
    case "ativo":
      return { label: "Ativo", tone: "success" };
    case "recusado":
      return { label: "Recusado", tone: "danger" };
    case "desativado":
      return { label: "Inativo", tone: "neutral" };
  }
}

export function situacaoConvite(status: StatusConvite): Situacao {
  switch (status) {
    case "enviado":
      return { label: "Enviado", tone: "info" };
    case "aberto":
      return { label: "Aguardando cadastro", tone: "warning" };
    case "usado":
      return { label: "Aceito", tone: "success" };
    case "expirado":
      return { label: "Expirado", tone: "neutral" };
    case "cancelado":
      return { label: "Cancelado", tone: "neutral" };
  }
}

/**
 * A 1ª instância é do formador direto: Instrutor para Facilitador, Supervisor
 * para Instrutor (regra do backend em decidir_solicitacao_certificacao).
 */
export function situacaoCertificacao(status: StatusCertificacao, perfilDoSolicitante?: string): Situacao {
  switch (status) {
    case "aguardando_aprovacao":
      return {
        label: perfilDoSolicitante === "instrutor" ? "Aguardando supervisor" : "Aguardando instrutor",
        tone: "warning",
      };
    case "aguardando_validacao":
      return { label: "Aguardando coordenação", tone: "warning" };
    case "emitido":
      return { label: "Validada", tone: "success" };
    case "recusado":
      return { label: "Reprovada", tone: "danger" };
  }
}

export function situacaoModulo(progressoPercentual: number): Situacao {
  if (progressoPercentual >= 100) return { label: "Concluído", tone: "success" };
  if (progressoPercentual > 0) return { label: "Em andamento", tone: "info" };
  return { label: "Não iniciado", tone: "neutral" };
}

export function situacaoTentativa(aprovado: boolean): Situacao {
  return aprovado ? { label: "Aprovado", tone: "success" } : { label: "Reprovado", tone: "danger" };
}

export function situacaoEncontro(dataInicio: string, dataFim: string, agora: Date = new Date()): Situacao {
  if (new Date(dataFim) < agora) return { label: "Encerrado", tone: "neutral" };
  if (new Date(dataInicio) <= agora) return { label: "Em andamento", tone: "warning" };
  return { label: "Agendado", tone: "info" };
}
