import Image from "next/image";
import Link from "next/link";
import type { Usuario } from "@/lib/dados";

export function MobileHeader({ sessao }: { sessao: Usuario }) {
  const iniciais = sessao.nome
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="surface-raised sticky top-0 z-30 flex items-center justify-between rounded-none px-4 py-3 md:hidden">
      <Image src="/logo-cuidadores.png" alt="Programa Treinamento de Habilidades para Cuidadores" width={724} height={490} style={{ height: 32, width: "auto" }} priority />
      <Link
        href="/perfil"
        title="Meus dados"
        aria-label="Meus dados"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-subtle text-caption font-bold text-primary"
      >
        {iniciais}
      </Link>
    </header>
  );
}
