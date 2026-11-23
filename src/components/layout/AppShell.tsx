import type { ReactNode } from "react";
import { CoSignatureFooter } from "@/components/brand/CoSignatureFooter";
import { exigirSessao } from "@/lib/sessao";
import { itensDeNavegacao } from "./nav";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { MobileHeader } from "./MobileHeader";
import { MobileTabBar } from "./NavLinks";

/** Estrutura das telas autenticadas. Exige login (e, opcionalmente, um dos perfis). */
export async function AppShell({
  children,
  perfis,
}: {
  children: ReactNode;
  perfis?: Parameters<typeof exigirSessao>[0];
}) {
  const sessao = await exigirSessao(perfis);
  const itens = itensDeNavegacao(sessao);

  return (
    <div className="flex min-h-screen">
      <Sidebar sessao={sessao} items={itens} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader sessao={sessao} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 pb-24 md:pb-8">
          <Header sessao={sessao} />
          <div className="animate-in">{children}</div>
        </main>
        <div className="hidden md:block">
          <CoSignatureFooter />
        </div>
      </div>
      <MobileTabBar items={itens} />
    </div>
  );
}
