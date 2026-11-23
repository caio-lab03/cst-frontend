import { AppShell } from "@/components/layout/AppShell";

export const metadata = {
  title: "Política de Privacidade — CST",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Legal
      </p>
      <h1 className="text-section-title mt-1">Política de Privacidade</h1>
      <p className="text-body mt-4 max-w-2xl text-ink-muted">
        Conteúdo em elaboração. Esta página descreverá como a plataforma
        trata dados pessoais e dados sensíveis de saúde, em conformidade com
        a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
      </p>
    </AppShell>
  );
}
