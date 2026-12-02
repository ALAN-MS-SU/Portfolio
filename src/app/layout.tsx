import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alan Martins - Desenvolvedor Full-Stack",
  description: "Portfolio de ALAN-MS-SU",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className="bg-body overflow-x-hidden">{children}</body>
    </html>
  );
}
