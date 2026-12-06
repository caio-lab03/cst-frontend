import { describe, expect, it } from "vitest";
import { iniciais, nomeCurto } from "./nome";

describe("iniciais", () => {
  it("ignora títulos como Dr. e Profa.", () => {
    expect(iniciais("Dr. Roberto Mendes")).toBe("RM");
    expect(iniciais("Profa. Helena Ramos")).toBe("HR");
  });
  it("usa primeiro e último nome", () => {
    expect(iniciais("Carlos Eduardo Silva")).toBe("CS");
    expect(iniciais("Juliana")).toBe("J");
  });
});

describe("nomeCurto", () => {
  it("primeiro e último nome, sem título", () => {
    expect(nomeCurto("Dr. Roberto Mendes")).toBe("Roberto Mendes");
    expect(nomeCurto("Carlos Eduardo Silva")).toBe("Carlos Silva");
    expect(nomeCurto("Juliana Costa")).toBe("Juliana Costa");
  });
});
