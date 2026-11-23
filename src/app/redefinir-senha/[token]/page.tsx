import { AuthShell } from "@/components/layout/AuthShell";
import { RedefinirForm } from "./RedefinirForm";

export const metadata = {
  title: "Redefinir senha — CST",
};

export default async function RedefinirSenhaPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  // O backend não expõe uma checagem prévia do token: a validade só é
  // conferida no momento do POST de redefinição (ver lib/acoes.ts).
  return (
    <AuthShell>
      <h1 className="text-section-title">Criar nova senha</h1>
      <p className="text-body mt-2 text-ink-muted">Use ao menos 6 caracteres.</p>
      <RedefinirForm token={token} />
    </AuthShell>
  );
}
