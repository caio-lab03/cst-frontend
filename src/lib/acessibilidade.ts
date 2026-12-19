export const TAMANHOS = [100, 115, 130, 150];

export const CONTRASTES = [
  { valor: "padrao", label: "Cores padrão" },
  { valor: "escuro", label: "Alto contraste escuro" },
  { valor: "claro", label: "Alto contraste claro" },
];

export const CHAVE_FONTE = "cst-fonte";
export const CHAVE_CONTRASTE = "cst-contraste";

/** Roda no <head>, antes da primeira pintura, para a página não piscar nas cores padrão. */
export const SCRIPT_PREFERENCIAS = `try{var h=document.documentElement,f=+localStorage.getItem("${CHAVE_FONTE}"),c=localStorage.getItem("${CHAVE_CONTRASTE}");if(${JSON.stringify(TAMANHOS)}.includes(f))h.style.fontSize=f+"%";if(${JSON.stringify(CONTRASTES.map((c) => c.valor))}.includes(c))h.dataset.contraste=c}catch(e){}`;
