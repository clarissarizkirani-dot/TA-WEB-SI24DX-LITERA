import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LITERA — Perpustakaan Digital",
  description:
    "Temukan pengetahuan dan jelajahi dunia melalui katalog perpustakaan digital LITERA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
