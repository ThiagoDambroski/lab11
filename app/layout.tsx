import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEISI Shop",
  description: "Laboratório 11 de Interfaces Web",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <header className="flex flex-col items-center gap-3 bg-blue-900 p-5 text-white">
          <h1 className="text-2xl font-bold">DEISI Shop</h1>
          <nav className="flex gap-5">
            <Link href="/">Início</Link>
            <Link href="/produtos">Produtos</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-4">{children}</main>
        <footer className="p-4 text-center">Thiago Dambroski - Lab 11</footer>
      </body>
    </html>
  );
}
