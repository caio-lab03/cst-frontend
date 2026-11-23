import { redirect } from "next/navigation";
import { AuthShell } from "@/components/layout/AuthShell";
import { buscarConvite, perfilLabel } from "@/lib/convites";
import { CadastroForm } from "./CadastroForm";

export const metadata = {
  title: "Cadastro por convite — CST",
};

export default async function CadastroPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const convite = await buscarConvite(token);

  if (!convite) redirect("/convite/invalido");

  return (
    <AuthShell wide>
      <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
        Convite para {perfilLabel[convite.perfil]}
      </p>
      <h1 className="text-section-title mt-1">Complete seu cadastro</h1>
      <p className="text-body mt-2 text-ink-muted">
        Curso: {convite.curso}. Após o envio, sua conta passa por aprovação antes de liberar o acesso.
      </p>

      <CadastroForm convite={convite} />
    </AuthShell>
  );
}
