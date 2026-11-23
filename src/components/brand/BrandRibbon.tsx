/**
 * Faixa decorativa horizontal para rodapé de painel (ex.: tela de
 * login): fitas com curvas variadas (evita o efeito "listras
 * paralelas") confinadas a uma tira baixa, para nunca cruzar o texto
 * acima. O círculo emerge da borda superior da tira.
 */
export function BrandWaveFooter({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 160"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 30 C 180 6, 300 54, 420 32 C 540 10, 640 46, 720 28"
        stroke="var(--color-warning)"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M0 58 C 160 38, 260 90, 400 64 C 520 42, 620 80, 720 60"
        stroke="var(--color-success)"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M0 90 C 180 66, 300 114, 420 92 C 540 70, 640 106, 720 88"
        stroke="var(--color-primary)"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M0 120 C 180 96, 300 144, 420 122 C 540 100, 640 136, 720 118"
        stroke="var(--color-institutional)"
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Elemento gráfico decorativo — reinterpretação do mosaico geométrico
 * do ISD Brand Book (seção "Cores e tipografia") usando as cores
 * institucionais: laranja, amarelo e as duas variações de teal.
 */
export function BrandRibbon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 320"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="300" cy="70" r="90" fill="var(--color-success)" />
      <path
        d="M-20 260 C 90 200, 150 320, 260 250 S 430 140, 470 190"
        stroke="var(--color-warning)"
        strokeWidth="26"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-30 220 C 80 160, 160 280, 270 210 S 420 110, 460 150"
        stroke="var(--color-success)"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-30 300 C 90 230, 150 340, 280 270 S 440 170, 480 210"
        stroke="var(--color-primary)"
        strokeWidth="26"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-20 340 C 100 270, 160 370, 300 300 S 440 210, 490 240"
        stroke="var(--color-institutional)"
        strokeWidth="26"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
