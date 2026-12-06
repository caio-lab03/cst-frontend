import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { obterSessao } from "@/lib/sessao";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Entrar — CST",
};

const logosInstitucionais = [
  { src: "/logo-isd-transparent.png", alt: "Instituto Santos Dumont — Ensino e Pesquisa", width: 699, height: 203 },
  { src: "/icon1-transparent.png", alt: "OPAS — Organização Pan-Americana da Saúde", width: 188, height: 85 },
  { src: "/logo2-transparent.png", alt: "Saúde sem Limite — Rede de Cuidados à Pessoa com Deficiência", width: 810, height: 455 },
  { src: "/icon2-transparent.png", alt: "SUS 35 anos", width: 148, height: 80 },
  { src: "/icon3-transparent.png", alt: "Ministério da Saúde", width: 185, height: 46 },
  { src: "/icon4-transparent.png", alt: "Governo do Brasil", width: 277, height: 121 },
];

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

        <div className="relative mt-6 flex flex-nowrap items-center justify-center gap-x-2 px-4 pb-10 lg:gap-x-4 lg:px-6 xl:gap-x-6">
          {logosInstitucionais.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-4 w-auto lg:h-[22px] xl:h-[26px]"
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col justify-center px-6 py-12 sm:px-16">
        <div className="mx-auto w-full max-w-sm">
          <Image
            src="/logo-cuidadores.png"
            alt="Programa Treinamento de Habilidades para Cuidadores"
            width={724}
            height={490}
            className="mx-auto mb-6 h-20 w-auto md:hidden"
            priority
          />

          <p className="text-section-title text-ink">Bem-vindo(a)</p>

          {senha === "redefinida" && (
            <div className="mt-6">
              <StatusBanner
                tone="success"
                title="Senha redefinida"
                description="Entre com a nova senha."
              />
            </div>
          )}

          <div className="surface-raised animate-in mt-6 rounded-lg p-6 sm:p-8">
            <LoginForm />
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <p className="text-caption text-ink-muted">
              Recebeu um convite por e-mail?{" "}
              {/* Demo: em produção a pessoa chega por /convite/:token, enviado no e-mail. */}
              <Link
                href="/convite/convite-valido-teste-2026"
                className="font-semibold text-primary underline-offset-2 transition-colors hover:underline"
              >
                Complete seu cadastro
              </Link>
              . O cadastro é feito somente por convite individual.
            </p>
            <p className="text-caption text-ink-muted">
              Precisa de ajuda para acessar?{" "}
              <a
                href="#"
                className="font-semibold text-institutional underline-offset-2 transition-colors hover:underline"
              >
                Fale com o suporte
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-border pt-6 md:hidden">
            {logosInstitucionais.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-3 w-auto opacity-80"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
