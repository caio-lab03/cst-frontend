import Image from "next/image";
import Link from "next/link";
import type { Usuario } from "@/lib/dados";
import { iniciais } from "@/lib/nome";

export function MobileHeader({ sessao }: { sessao: Usuario }) {
  return (
    <header className="surface-raised sticky top-0 z-30 flex items-center justify-between rounded-none border-x-0 border-t-0 px-4 py-2.5 md:hidden">
      <Image
        src="/logo-cuidadores.png"
        alt="Programa Treinamento de Habilidades para Cuidadores"
        width={724}
        height={490}
        className="h-8 w-auto"
        priority
      />
      <Link
        href="/perfil"
        aria-label="Meus dados"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-subtle text-caption font-semibold text-primary"
      >
        {iniciais(sessao.nome)}
      </Link>
    </header>
  );
}
