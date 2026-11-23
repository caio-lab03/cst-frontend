import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Acesso negado — CST",
};

export default function NaoAutorizadoPage() {
  return (
    <AppShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-danger">Acesso negado</p>
      <h1 className="text-section-title mt-1">Você não tem permissão para ver esta página</h1>
      <p className="text-body mt-2 text-ink-muted">
        O seu perfil não dá acesso a este conteúdo. Se precisar dele, fale com o seu responsável.
      </p>
      <Button href="/inicio" className="mt-6">
        Voltar ao início
      </Button>
    </AppShell>
  );
}
