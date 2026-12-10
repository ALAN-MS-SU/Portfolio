
import type { Metadata } from "next";
import { getUiScalerSsrScript } from "ui-scaler";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alan Martins - Desenvolvedor Full-Stack",
  description: "Portfolio de ALAN-MS-SU",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: getUiScalerSsrScript({baseFontSize:12}),  }}
        ></script>
      </head>
      <body className="bg-body overflow-x-hidden">{children}</body>
    </html>
  );
}
