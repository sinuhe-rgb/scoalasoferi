import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Școala de Șoferi – Curs Legislație",
  description: "Curs interactiv de legislație rutieră cu grile de autoevaluare",
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  themeColor: "#1a2332",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
