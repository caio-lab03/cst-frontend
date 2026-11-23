import { AppShell } from "@/components/layout/AppShell";

export const metadata = {
  title: "Termos de Uso — CST",
};

export default function TermosDeUsoPage() {
  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Legal
      </p>
      <h1 className="text-section-title mt-1">Termos de Uso</h1>
      <p className="text-body mt-4 max-w-2xl text-ink-muted">
        Conteúdo em elaboração. Os termos de uso da plataforma CST — Caregiver
        Skills Training serão publicados aqui.
      </p>
    </AppShell>
  );
}
