import { describe, expect, it } from "vitest";
import {
  situacaoCertificacao,
  situacaoConvite,
  situacaoEncontro,
  situacaoModulo,
  situacaoTentativa,
  situacaoUsuario,
} from "./status";

describe("situacaoUsuario", () => {
  it("mapeia os 4 estados reais do backend", () => {
    expect(situacaoUsuario("pendente")).toEqual({ label: "Aguardando aprovação", tone: "warning" });
    expect(situacaoUsuario("ativo").tone).toBe("success");
    expect(situacaoUsuario("recusado").tone).toBe("danger");
    expect(situacaoUsuario("desativado")).toEqual({ label: "Inativo", tone: "neutral" });
  });
});

describe("situacaoConvite", () => {
  it("convite usado é aceito; expirado e cancelado são neutros", () => {
    expect(situacaoConvite("usado")).toEqual({ label: "Aceito", tone: "success" });
    expect(situacaoConvite("expirado").tone).toBe("neutral");
    expect(situacaoConvite("cancelado").tone).toBe("neutral");
    expect(situacaoConvite("enviado").tone).toBe("info");
  });
});

describe("situacaoCertificacao", () => {
  it("1ª instância indica o formador certo pelo perfil do solicitante", () => {
    expect(situacaoCertificacao("aguardando_aprovacao", "facilitador").label).toBe("Aguardando instrutor");
    expect(situacaoCertificacao("aguardando_aprovacao", "instrutor").label).toBe("Aguardando supervisor");
  });

  it("aprovação do formador nunca aparece como certificação validada", () => {
    expect(situacaoCertificacao("aguardando_validacao")).toEqual({ label: "Aguardando coordenação", tone: "warning" });
    expect(situacaoCertificacao("emitido")).toEqual({ label: "Validada", tone: "success" });
  });
});

describe("situacaoModulo", () => {
  it("deriva do progresso real", () => {
    expect(situacaoModulo(0).label).toBe("Não iniciado");
    expect(situacaoModulo(40).label).toBe("Em andamento");
    expect(situacaoModulo(100).label).toBe("Concluído");
  });
});

describe("situacaoTentativa", () => {
  it("aprovado e reprovado", () => {
    expect(situacaoTentativa(true).tone).toBe("success");
    expect(situacaoTentativa(false).tone).toBe("danger");
  });
});

describe("situacaoEncontro", () => {
  const agora = new Date("2026-12-10T12:00:00Z");
  it("deriva da data do encontro", () => {
    expect(situacaoEncontro("2026-12-01T10:00:00Z", "2026-12-01T12:00:00Z", agora).label).toBe("Encerrado");
    expect(situacaoEncontro("2026-12-10T11:00:00Z", "2026-12-10T13:00:00Z", agora).label).toBe("Em andamento");
    expect(situacaoEncontro("2026-12-20T10:00:00Z", "2026-12-20T12:00:00Z", agora).label).toBe("Agendado");
  });
});
