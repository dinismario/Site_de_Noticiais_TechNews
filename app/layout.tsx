import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./src/components/Navbar";
import Footer from "./src/components/Footer";


export const metadata: Metadata = {
  title: "TechNews — Notícias de T.I",
  description: "Últimas notícias de tecnologia em tempo real.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
