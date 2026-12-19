import { describe, expect, it } from "vitest";
import type { Usuario } from "@/lib/dados";
import { agruparNavegacao, hrefAtivo, itensDeNavegacao } from "./nav";

const sessao = (perfil: Usuario["perfil"], etapaInstrutor?: Usuario["etapaInstrutor"]) =>
  ({ perfil, etapaInstrutor }) as Usuario;

describe("itensDeNavegacao", () => {
  it("facilitador e instrutor em formação veem a jornada de formação", () => {
    for (const s of [sessao("facilitador"), sessao("instrutor", "formacao")]) {
      const hrefs = itensDeNavegacao(s).map((i) => i.href);
      expect(hrefs).toEqual(["/inicio", "/formacao", "/materiais", "/quiz", "/agenda", "/certificados"]);
    }
  });

  it("gestão não vê a trilha e não vê rotas sem backend", () => {
    const hrefs = itensDeNavegacao(sessao("gestor")).map((i) => i.href);
    expect(hrefs).toContain("/usuarios/pendentes");
    expect(hrefs).toContain("/certificacoes");
    expect(hrefs).not.toContain("/formacao");
    expect(hrefs.some((h) => /notificac|relatorio|configurac/.test(h))).toBe(false);
  });

  it("só o gestor tem cadastro direto de administrador", () => {
    expect(itensDeNavegacao(sessao("gestor")).map((i) => i.href)).toContain("/usuarios/novo");
    expect(itensDeNavegacao(sessao("coordenador")).map((i) => i.href)).not.toContain("/usuarios/novo");
  });

  it("instrutor formador mantém acesso ao próprio certificado; supervisor não tem", () => {
    expect(itensDeNavegacao(sessao("instrutor", "formador")).map((i) => i.href)).toContain("/certificados");
    expect(itensDeNavegacao(sessao("supervisor")).map((i) => i.href)).not.toContain("/certificados");
  });

  it("barra do celular nunca passa de 5 itens", () => {
    for (const p of ["gestor", "coordenador", "secretario", "supervisor", "instrutor", "facilitador"] as const) {
      expect(itensDeNavegacao(sessao(p)).filter((i) => i.mobile).length).toBeLessThanOrEqual(5);
    }
  });
});

describe("hrefAtivo", () => {
  const items = itensDeNavegacao(sessao("gestor"));
  it("escolhe o item mais específico", () => {
    expect(hrefAtivo("/usuarios/pendentes", items)).toBe("/usuarios/pendentes");
    expect(hrefAtivo("/usuarios", items)).toBe("/usuarios");
    expect(hrefAtivo("/usuarios/42", items)).toBe("/usuarios");
  });
  it("não confunde prefixo parcial", () => {
    expect(hrefAtivo("/usuariosx", items)).toBeUndefined();
  });
});

describe("agruparNavegacao", () => {
  it("agrupa por área preservando a ordem", () => {
    const grupos = agruparNavegacao(itensDeNavegacao(sessao("facilitador")));
    expect(grupos.map((g) => g.grupo)).toEqual(["Visão geral", "Formação", "Acompanhamento", "Documentos"]);
  });
});
