import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImageTo3D Studio",
  description: "Protótipo local para geração simulada de assets 3D a partir de imagem.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
