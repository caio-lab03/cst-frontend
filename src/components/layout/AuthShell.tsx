import Image from "next/image";
import type { ReactNode } from "react";

export function AuthShell({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center px-6 py-10">
      <Image
        src="/logo-cuidadores.png"
        alt="Programa Treinamento de Habilidades para Cuidadores"
        width={724}
        height={490}
        style={{ height: 80, width: "auto" }}
        priority
      />
      <main
        className={`surface-raised animate-in mt-8 w-full ${wide ? "max-w-2xl" : "max-w-md"} rounded-lg p-6 sm:p-10`}
      >
        {children}
      </main>
    </div>
  );
}
