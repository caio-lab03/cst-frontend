import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { obterSessao } from "@/lib/sessao";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Entrar — CST",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ senha?: string }>;
}) {
  if (await obterSessao()) redirect("/inicio");
  const { senha } = await searchParams;

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <section className="relative hidden flex-col overflow-hidden border-r border-border bg-background text-ink md:flex">
        <div className="relative min-h-0 w-full flex-1">
          <Image
            src="/background00.png"
            alt=""
            fill
            sizes="50vw"
            className="object-contain object-top"
            priority
          />
        </div>

        <div className="relative mt-6 flex flex-nowrap items-center justify-center gap-x-6 px-6 pb-10">
          <Image
            src="/logo-isd-transparent.png"
            alt="Instituto Santos Dumont — Ensino e Pesquisa"
            width={699}
            height={203}
            style={{ height: 26, width: "auto" }}
          />
          <Image
            src="/icon1-transparent.png"
            alt="OPAS — Organização Pan-Americana da Saúde"
            width={188}
            height={85}
            style={{ height: 26, width: "auto" }}
          />
          <Image
            src="/logo2-transparent.png"
            alt="Saúde sem Limite — Rede de Cuidados à Pessoa com Deficiência"
            width={810}
            height={455}
            style={{ height: 26, width: "auto" }}
          />
          <Image
            src="/icon2-transparent.png"
            alt="SUS 35 anos"
            width={148}
            height={80}
            style={{ height: 26, width: "auto" }}
          />
          <Image
            src="/icon3-transparent.png"
            alt="Ministério da Saúde"
            width={185}
            height={46}
            style={{ height: 26, width: "auto" }}
          />
          <Image
            src="/icon4-transparent.png"
            alt="Governo do Brasil"
            width={277}
            height={121}
            style={{ height: 26, width: "auto" }}
          />
        </div>
      </section>

      <section className="flex flex-col justify-center px-6 py-12 sm:px-16">
        <div className="glass-strong animate-in relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl p-6 sm:p-10">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-warning to-success"
          />

          <div>
            <p className="text-section-title text-ink">Bem-vindo(a)</p>
            <p className="text-caption mt-1 text-ink-muted">
              Entre com suas credenciais institucionais para acessar a plataforma.
            </p>
          </div>

          {senha === "redefinida" && (
            <div className="mt-6">
              <StatusBanner
                tone="success"
                title="Senha redefinida"
                description="Entre com a nova senha."
              />
            </div>
          )}

          <LoginForm />

          <hr className="my-7 border-border" />

          <div className="flex flex-col gap-3">
            <p className="text-caption text-ink-muted">
              Recebeu um convite por e-mail?{" "}
              {/* Demo: em produção a pessoa chega por /convite/:token, enviado no e-mail. */}
              <Link href="/convite/convite-valido-teste-2026" className="font-semibold text-primary">
                Complete seu cadastro
              </Link>
              . O cadastro é feito somente por convite individual.
            </p>
            <p className="text-caption text-ink-muted">
              Precisa de ajuda para acessar?{" "}
              <a href="#" className="font-semibold text-institutional">
                Fale com o suporte
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
