import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { obterSessao } from "@/lib/sessao";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Entrar — CST",
};

// Contas semeadas no backend (CST-main, InMemoryMockRepository) para testes.
const contasDemo = [
  ["Gestor", "roberto.mendes@saude.gov.br"],
  ["Coordenador", "helena.ramos@saude.gov.br"],
  ["Instrutor", "carlos.silva@saude.gov.br"],
  ["Facilitador", "juliana.costa@saude.gov.br"],
  ["Conta pendente", "lucas.ferreira@saude.gov.br"],
  ["Conta recusada", "tatiane.alves@saude.gov.br"],
  ["Conta desativada", "rodrigo.antunes@saude.gov.br"],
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

        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 px-12 pb-10">
          <Image
            src="/logo-isd-transparent.png"
            alt="Instituto Santos Dumont — Ensino e Pesquisa"
            width={699}
            height={203}
            style={{ height: 34, width: "auto" }}
          />
          <Image
            src="/icon1-transparent.png"
            alt="OPAS — Organização Pan-Americana da Saúde"
            width={188}
            height={85}
            style={{ height: 34, width: "auto" }}
          />
          <Image
            src="/logo2-transparent.png"
            alt="Saúde sem Limite — Rede de Cuidados à Pessoa com Deficiência"
            width={810}
            height={455}
            style={{ height: 34, width: "auto" }}
          />
          <Image
            src="/icon2-transparent.png"
            alt="SUS 35 anos"
            width={148}
            height={80}
            style={{ height: 34, width: "auto" }}
          />
          <Image
            src="/icon3-transparent.png"
            alt="Ministério da Saúde"
            width={185}
            height={46}
            style={{ height: 34, width: "auto" }}
          />
          <Image
            src="/icon4-transparent.png"
            alt="Governo do Brasil"
            width={277}
            height={121}
            style={{ height: 34, width: "auto" }}
          />
        </div>
      </section>

      <section className="flex flex-col justify-center px-6 py-12 sm:px-16">
        <div className="glass-strong animate-in mx-auto w-full max-w-sm rounded-2xl p-6 sm:p-10">
          <p className="text-caption font-semibold uppercase tracking-wide text-ink-muted">
            Bem-vindo(a)
          </p>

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

          <hr className="my-8 border-[rgba(30,39,73,0.1)]" />

          <p className="text-caption text-ink-muted">
            Recebeu um convite por e-mail?{" "}
            {/* Demo: em produção a pessoa chega por /convite/:token, enviado no e-mail. */}
            <Link href="/convite/convite-valido-teste-2026" className="font-semibold text-primary">
              Complete seu cadastro
            </Link>
          </p>
          <p className="text-caption mt-2 text-ink-muted">
            O cadastro é feito somente por convite individual.
          </p>

          <hr className="my-8 border-[rgba(30,39,73,0.1)]" />

          <p className="text-caption text-ink-muted">
            Precisa de ajuda para acessar?{" "}
            <a href="#" className="font-semibold text-institutional">
              Fale com o suporte
            </a>
          </p>

          {/* Apenas na demonstração: remover quando houver autenticação real. */}
          <details className="mt-6 text-caption text-ink-muted">
            <summary className="cursor-pointer font-semibold">Contas de demonstração</summary>
            <p className="mt-2">Senha de todas: 123456</p>
            <ul className="mt-1 list-disc pl-5">
              {contasDemo.map(([perfil, email]) => (
                <li key={email}>
                  {perfil}: {email}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </div>
  );
}
