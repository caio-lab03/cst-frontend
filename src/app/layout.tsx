import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { BarraAcessibilidade } from "@/components/layout/BarraAcessibilidade";
import { SCRIPT_PREFERENCIAS } from "@/lib/acessibilidade";
import "./globals.css";

// Plex Sans para texto corrido; Plex Mono para dados (datas, códigos, IDs, números).
const brandFont = IBM_Plex_Sans({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-data",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "CST — Caregiver Skills Training",
  description:
    "Treinamento de Habilidades para Cuidadores — plataforma de formação da Rede de Cuidado à Pessoa com Deficiência, Instituto Santos Dumont.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${brandFont.variable} ${monoFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_PREFERENCIAS }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-ink">
        <BarraAcessibilidade />
        {children}
      </body>
    </html>
  );
}
