import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Brasil & Bello Advocacia | Trabalhista empresarial e defesa médica em Manaus",
  description:
    "Escritório de advocacia em Manaus com atuação em Direito do Trabalho para empresas, defesa médica e hospitalar e causas de trabalhadores.",
  // Proposta ainda não aprovada pelo escritório: fora dos buscadores.
  // Remover ao publicar a versão oficial.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
