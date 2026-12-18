import { describe, expect, it } from "vitest";
import type { Convite, Usuario } from "@/lib/dados";
import { indicadores, progressoPorEquipe, progressoPorEstado } from "./indicadores";

const u = (perfil: Usuario["perfil"], status: Usuario["status"], etapaInstrutor?: Usuario["etapaInstrutor"]) =>
  ({ perfil, status, etapaInstrutor }) as Usuario;
const c = (status: Convite["status"]) => ({ status }) as Convite;

describe("indicadores", () => {
  const r = indicadores(
    [
      u("gestor", "ativo"),
      u("supervisor", "ativo"),
      u("instrutor", "ativo", "formacao"),
      u("instrutor", "ativo"), // sem etapa = formador
      u("instrutor", "pendente", "formacao"),
      u("facilitador", "ativo"),
      u("facilitador", "pendente"),
      u("facilitador", "recusado"),
    ],
    [c("enviado"), c("aberto"), c("usado"), c("expirado")],
    [{ status: "aguardando_aprovacao" }, { status: "aguardando_validacao" }, { status: "aguardando_validacao" }],
  );

  it("conta só ativos por nível, separando etapa do instrutor", () => {
    expect(r.participantesAtivos).toBe(5);
    expect(r.instrutoresEmFormacao).toBe(1);
    expect(r.instrutoresFormadores).toBe(1);
    expect(r.facilitadores).toBe(1);
  });

  it("pendências por nível, convites em aberto e instâncias de certificação", () => {
    expect(r.pendentes).toMatchObject({ total: 2, instrutores: 1, facilitadores: 1 });
    expect(r.convitesAguardandoCadastro).toBe(2);
    expect(r.certificacoesPrimeiraInstancia).toBe(1);
    expect(r.certificacoesValidacao).toBe(2);
  });
});

describe("progresso", () => {
  const p = (id: string, perfil: Usuario["perfil"], progresso: number, extra: Partial<Usuario> = {}) =>
    ({ id, perfil, progresso, status: "ativo", nome: id, ...extra }) as Usuario;
  const pessoas = [
    p("sup", "supervisor", 100, { estado: "RN" }),
    p("a", "instrutor", 50, { estado: "RN", responsavelId: "sup", etapaInstrutor: "formacao" }),
    p("b", "instrutor", 0, { estado: "RN", responsavelId: "sup", etapaInstrutor: "formacao" }),
    p("c", "instrutor", 100, { estado: "RN", responsavelId: "sup", status: "recusado" }),
    p("d", "facilitador", 40),
  ];

  it("por Estado: só ativos em formação entram na média e 'Não informado' fica por último", () => {
    const r = progressoPorEstado(pessoas, [{ status: "enviado", estado: "CE" } as Convite]);
    expect(r.map((e) => [e.nome, e.progresso, e.convites])).toEqual([
      ["Ceará", null, 1],
      ["Rio Grande do Norte", 25, 0],
      ["Não informado", 40, 0],
    ]);
  });

  it("por equipe: usa o vínculo com o responsável e ignora instrutor em formação", () => {
    const r = progressoPorEquipe(pessoas);
    expect(r.map((e) => [e.responsavel.id, e.pessoas, e.progresso])).toEqual([["sup", 2, 25]]);
  });
});
