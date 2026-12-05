import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIMPADU · Kemaritiman Polbeng",
  description: "Ruang kerja terintegrasi program studi dan UPPS untuk tata kelola dan mutu berkelanjutan.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
