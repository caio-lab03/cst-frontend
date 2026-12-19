"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { CHAVE_CONTRASTE, CHAVE_FONTE, CONTRASTES, TAMANHOS } from "@/lib/acessibilidade";
import { IconContrast } from "./icons";

const VLIBRAS = "https://vlibras.gov.br/app";

// O <html> guarda o estado: o script do layout já aplicou a preferência salva antes da hidratação.
function observar(aoMudar: () => void) {
  const observador = new MutationObserver(aoMudar);
  observador.observe(document.documentElement, { attributeFilter: ["style", "data-contraste"] });
  return () => observador.disconnect();
}
const lerFonte = () => parseInt(document.documentElement.style.fontSize) || 100;
const lerContraste = () => document.documentElement.dataset.contraste ?? "padrao";

function salvar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Armazenamento bloqueado: a preferência vale só até recarregar a página.
  }
}

const botao =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2 font-semibold text-ink hover:bg-background aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

/** Tamanho do texto, contraste e VLibras — presente em todas as páginas, inclusive no login. */
export function BarraAcessibilidade() {
  const fonte = useSyncExternalStore(observar, lerFonte, () => 100);
  const contraste = useSyncExternalStore(observar, lerContraste, () => "padrao");
  const indice = TAMANHOS.indexOf(fonte);

  function mudarFonte(passo: number) {
    const novo = TAMANHOS[indice + passo];
    if (!novo) return;
    document.documentElement.style.fontSize = `${novo}%`;
    salvar(CHAVE_FONTE, String(novo));
  }

  function mudarContraste(valor: string) {
    document.documentElement.dataset.contraste = valor;
    salvar(CHAVE_CONTRASTE, valor);
  }

  return (
    <section
      aria-label="Recursos de acessibilidade"
      className="flex flex-wrap items-center justify-end gap-x-4 border-b border-border bg-surface px-4 py-0.5 text-caption text-ink"
    >
      <div role="group" aria-label="Tamanho do texto" className="flex items-center">
        <button
          type="button"
          aria-label="Diminuir texto"
          aria-disabled={indice === 0}
          onClick={() => mudarFonte(-1)}
          className={botao}
        >
          A−
        </button>
        <output aria-live="polite" className="min-w-11 text-center font-mono tabular-nums">
          {fonte}%
        </output>
        <button
          type="button"
          aria-label="Aumentar texto"
          aria-disabled={indice === TAMANHOS.length - 1}
          onClick={() => mudarFonte(1)}
          className={botao}
        >
          A+
        </button>
      </div>
      {/* O select nativo cobre o ícone, invisível: clique, teclado e leitor de tela continuam funcionando. */}
      <div className="relative flex h-11 w-11 items-center justify-center rounded-md outline-primary hover:bg-background has-[:focus-visible]:outline-2">
        <IconContrast />
        <select
          aria-label="Contraste"
          title="Contraste"
          value={contraste}
          onChange={(e) => mudarContraste(e.target.value)}
          className="absolute inset-0 cursor-pointer bg-surface text-ink opacity-0"
        >
          {CONTRASTES.map((c) => (
            <option key={c.valor} value={c.valor}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <Script
        src={`${VLIBRAS}/vlibras-plugin.js`}
        strategy="lazyOnload"
        onLoad={() => {
          const { VLibras } = window as unknown as { VLibras: { Widget: new (url: string) => unknown } };
          new VLibras.Widget(VLIBRAS);
        }}
      />
    </section>
  );
}
