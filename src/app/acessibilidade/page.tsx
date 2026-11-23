import { AppShell } from "@/components/layout/AppShell";

export const metadata = {
  title: "Acessibilidade — CST",
};

export default function AcessibilidadePage() {
  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Compromisso
      </p>
      <h1 className="text-section-title mt-1">Acessibilidade</h1>
      <p className="text-body mt-4 max-w-2xl text-ink-muted">
        Conteúdo em elaboração. Esta página descreverá os recursos de
        acessibilidade da plataforma — como suporte a Libras (VLibras),
        navegação por teclado e compatibilidade com leitores de tela — e como
        reportar barreiras encontradas.
      </p>
    </AppShell>
  );
}
