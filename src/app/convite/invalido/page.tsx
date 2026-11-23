import { AuthShell } from "@/components/layout/AuthShell";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Convite inválido — CST",
};

export default function ConviteInvalidoPage() {
  return (
    <AuthShell>
      <p className="text-caption font-semibold uppercase tracking-wide text-danger">
        Convite inválido
      </p>
      <h1 className="text-section-title mt-1">Não foi possível usar este convite</h1>
      <p className="text-body mt-3 text-ink-muted">
        O link pode estar expirado, já ter sido utilizado ou estar incorreto. O
        cadastro na plataforma é feito somente por convite individual.
      </p>
      <p className="text-body mt-3 text-ink-muted">
        Peça um novo convite ao seu responsável (Instrutor ou Coordenador).
      </p>
      <Button href="/login" variant="outline" className="mt-8 w-full">
        Ir para o login
      </Button>
    </AuthShell>
  );
}
