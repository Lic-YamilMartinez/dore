import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOREYA | Semijoyas en Paraguay",
  description: "Descubrí DOREYA, una marca de semijoyas que celebra tu esencia y la elegancia en cada detalle.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-PY">
      <body>{children}</body>
    </html>
  );
}
