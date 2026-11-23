import { describe, expect, it } from "vitest";
import { consomeJornadaDeCurso, itensUsuarios, perfisConvidaveis } from "./permissoes";

describe("consomeJornadaDeCurso", () => {
  it("facilitador sempre consome a trilha", () => {
    expect(consomeJornadaDeCurso({ perfil: "facilitador" })).toBe(true);
  });

  it("instrutor em formação consome a trilha, como o facilitador", () => {
    expect(consomeJornadaDeCurso({ perfil: "instrutor", etapaInstrutor: "formacao" })).toBe(true);
  });

  it("instrutor formador não consome (é administrativo)", () => {
    expect(consomeJornadaDeCurso({ perfil: "instrutor", etapaInstrutor: "formador" })).toBe(false);
  });

  it("instrutor sem etapaInstrutor (dado do backend atual) é tratado como formador — preserva o comportamento de hoje", () => {
    expect(consomeJornadaDeCurso({ perfil: "instrutor" })).toBe(false);
  });

  for (const perfil of ["gestor", "coordenador", "secretario", "supervisor"] as const) {
    it(`${perfil} nunca consome a trilha`, () => {
      expect(consomeJornadaDeCurso({ perfil })).toBe(false);
    });
  }
});

describe("perfisConvidaveis", () => {
  it("gestor, coordenador e secretário convidam instrutor e facilitador", () => {
    for (const perfil of ["gestor", "coordenador", "secretario"] as const) {
      expect(perfisConvidaveis(perfil)).toEqual(["instrutor", "facilitador"]);
    }
  });

  it("supervisor só convida instrutor", () => {
    expect(perfisConvidaveis("supervisor")).toEqual(["instrutor"]);
  });

  it("instrutor formador convida facilitador", () => {
    expect(perfisConvidaveis("instrutor", "formador")).toEqual(["facilitador"]);
  });

  it("instrutor sem etapa informada convida facilitador — preserva o comportamento de hoje", () => {
    expect(perfisConvidaveis("instrutor")).toEqual(["facilitador"]);
  });

  it("instrutor em formação (aluno) não convida ninguém", () => {
    expect(perfisConvidaveis("instrutor", "formacao")).toEqual([]);
  });

  it("facilitador não convida ninguém", () => {
    expect(perfisConvidaveis("facilitador")).toEqual([]);
  });
});

describe("itensUsuarios", () => {
  it("gestor, coordenador e secretário veem importar lista e cadastros antigos", () => {
    for (const perfil of ["gestor", "coordenador", "secretario"] as const) {
      const hrefs = itensUsuarios(perfil).map((i) => i.href);
      expect(hrefs).toContain("/usuarios/importar");
      expect(hrefs).toContain("/usuarios/legados");
    }
  });

  it("supervisor e instrutor não veem importar lista nem cadastros antigos", () => {
    for (const perfil of ["supervisor", "instrutor"] as const) {
      const hrefs = itensUsuarios(perfil).map((i) => i.href);
      expect(hrefs).not.toContain("/usuarios/importar");
      expect(hrefs).not.toContain("/usuarios/legados");
    }
  });

  it("só o gestor vê o cadastro administrativo direto", () => {
    expect(itensUsuarios("gestor").map((i) => i.href)).toContain("/usuarios/novo");
    for (const perfil of ["coordenador", "secretario", "supervisor", "instrutor"] as const) {
      expect(itensUsuarios(perfil).map((i) => i.href)).not.toContain("/usuarios/novo");
    }
  });
});
