import { AuthShell } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Cadastro em análise — CST",
};

export default function AguardandoAprovacaoPage() {
  return (
    <AuthShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-success">
        Cadastro recebido
      </p>
      <h1 className="text-section-title mt-1">Sua conta está em análise</h1>
      <p className="text-body mt-3 text-ink-muted">
        Seu cadastro foi enviado ao responsável pela aprovação. Você receberá um
        e-mail assim que o acesso for liberado.
      </p>
      <p className="text-body mt-3 text-ink-muted">
        Até lá, não é possível entrar na plataforma.
      </p>
      <Button href="/login" variant="outline" className="mt-8 w-full">
        Voltar ao login
      </Button>
    </AuthShell>
  );
}
