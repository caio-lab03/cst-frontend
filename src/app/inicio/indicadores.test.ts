import { describe, expect, it } from "vitest";
import type { Convite, Usuario } from "@/lib/dados";
import { indicadores } from "./indicadores";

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
