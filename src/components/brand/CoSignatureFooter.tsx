import Image from "next/image";
import Link from "next/link";
import { IsdLogo } from "./IsdLogo";

const LOGO_HEIGHT = 18;

const legalLinks = [
  { href: "/termos-de-uso", label: "Termos de Uso" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/acessibilidade", label: "Acessibilidade" },
];

export function CoSignatureFooter() {
  return (
    <footer className="border-t border-border bg-surface px-6 py-5">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 lg:grid-cols-3">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
          <IsdLogo height={LOGO_HEIGHT} />
          <Image
            src="/icon1-transparent.png"
            alt="OPAS — Organização Pan-Americana da Saúde"
            width={188}
            height={85}
            style={{ height: LOGO_HEIGHT, width: "auto" }}
          />
          <Image
            src="/logo2-transparent.png"
            alt="Saúde sem Limite — Rede de Cuidados à Pessoa com Deficiência"
            width={810}
            height={455}
            style={{ height: LOGO_HEIGHT, width: "auto" }}
          />
          <Image
            src="/icon2-transparent.png"
            alt="SUS 35 anos"
            width={148}
            height={80}
            style={{ height: LOGO_HEIGHT, width: "auto" }}
          />
          <Image
            src="/icon3-transparent.png"
            alt="Ministério da Saúde"
            width={185}
            height={46}
            style={{ height: LOGO_HEIGHT, width: "auto" }}
          />
          <Image
            src="/icon4-transparent.png"
            alt="Governo Federal"
            width={277}
            height={121}
            style={{ height: LOGO_HEIGHT, width: "auto" }}
          />
        </div>

        <p className="text-center text-[0.6875rem] text-ink-muted">
          © {new Date().getFullYear()} CST — Instituto Santos Dumont. Todos os
          direitos reservados.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:justify-end">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.6875rem] font-semibold text-ink-muted hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
