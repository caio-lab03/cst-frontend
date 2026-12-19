import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");

function tokens(seletor: string): Record<string, string> {
  const bloco = css.split(`${seletor} {`)[1].split("}")[0];
  return Object.fromEntries([...bloco.matchAll(/--color-([\w-]+): (#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
}

function luminancia(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [maior, menor] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (maior + 0.05) / (menor + 0.05);
}

const carimbos = ["neutral", "info", "warning", "success", "danger"].map((t) => `stamp-${t}`);
const pares = [
  ...["ink", "ink-muted", "primary", "danger", "success", "institutional", ...carimbos].map((t) => [t, "surface"]),
  ...["ink", "ink-muted", "primary"].map((t) => [t, "background"]),
  ...["primary-subtle", "accent-subtle", "success-subtle", "warning-subtle", "danger-subtle"].map((f) => ["ink", f]),
  ["ink-muted", "danger-subtle"],
  ["primary", "primary-subtle"],
  ...["primary", "primary-hover", "accent", "ink", "ink-hover", "danger", "danger-hover", "stamp-success", "stamp-danger"].map(
    (f) => ["on-solid", f],
  ),
];

describe.each(["escuro", "claro"])("alto contraste %s", (tema) => {
  const cores = { ...tokens(":root"), ...tokens(`html[data-contraste="${tema}"]`) };
  it.each(pares)("%s sobre %s tem pelo menos 7:1", (texto, fundo) => {
    expect(contraste(cores[texto], cores[fundo])).toBeGreaterThanOrEqual(7);
  });
});
