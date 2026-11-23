import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

/**
 * A tipografia oficial do ISD (Brand Book v.02/2015) é "Agenda"
 * (Regular/Medium/Light), uma fonte proprietária. Manrope é usada aqui
 * como substituta gratuita mais próxima (geométrica, mesma família de
 * pesos). Para fidelidade total, licenciar Agenda e trocar aqui.
 */
const brandFont = Manrope({
  variable: "--font-brand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CST — Caregiver Skills Training",
  description:
    "Treinamento de Habilidades para Cuidadores — plataforma de formação da Rede de Cuidado à Pessoa com Deficiência, Instituto Santos Dumont.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${brandFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-ink">
        {children}
      </body>
    </html>
  );
}
