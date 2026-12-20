import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/i18n/lang";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rafael Luz · Professor, Pesquisador e Desenvolvedor Full Stack",
  description:
    "Portfólio de Rafael Luz Araújo: professor do IFPI, pesquisador em visão computacional e IA, desenvolvedor full stack e cientista de dados.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable} antialiased`}>
      <body className="min-h-screen bg-ink">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
