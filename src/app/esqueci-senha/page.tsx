import Link from "next/link";
import { AuthShell } from "@/components/layout/AuthShell";
import { EsqueciForm } from "./EsqueciForm";

export const metadata = {
  title: "Esqueci minha senha — CST",
};

export default function EsqueciSenhaPage() {
  return (
    <AuthShell>
      <h1 className="text-section-title">Esqueci minha senha</h1>
      <p className="text-body mt-2 text-ink-muted">
        Informe o e-mail da sua conta e enviaremos um link para criar uma nova senha.
      </p>
      <EsqueciForm />
      <Link href="/login" className="text-caption mt-6 inline-block font-semibold text-primary">
        Voltar ao login
      </Link>
      {process.env.NODE_ENV !== "production" && (
        <p className="text-caption mt-6 text-ink-muted">
          Demonstração: o link enviado é registrado no console do servidor. Para testar agora, use{" "}
          <Link href="/redefinir-senha/token-reset-senha-teste" className="font-semibold text-primary">
            este link
          </Link>{" "}
          (conta do instrutor Carlos Eduardo Silva).
        </p>
      )}
    </AuthShell>
  );
}
