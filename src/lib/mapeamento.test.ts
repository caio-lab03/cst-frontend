import { describe, expect, it } from "vitest";
import { usuarioDaApi, type UsuarioApi } from "./mapeamento";

const base: UsuarioApi = {
  id: 1,
  cpf: "12345678900",
  nome: "Teste",
  email: "teste@exemplo.com",
  perfil: "instrutor",
  status: "ativo",
  criado_em: "2026-01-01T00:00:00Z",
};

describe("usuarioDaApi — etapa_instrutor", () => {
  it("mapeia etapa_instrutor quando o backend manda", () => {
    expect(usuarioDaApi({ ...base, etapa_instrutor: "formacao" }).etapaInstrutor).toBe("formacao");
  });

  it("fica undefined quando o backend não manda (contrato atual) — não inventa um valor", () => {
    expect(usuarioDaApi(base).etapaInstrutor).toBeUndefined();
  });
});
