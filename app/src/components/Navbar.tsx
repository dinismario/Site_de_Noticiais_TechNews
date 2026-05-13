"use client";
import Link from "next/link";
import { useState } from "react";
/*import { useAuth } from "@/src/hooks/useAuth";*/
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-8 py-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          TechNews<span className="text-cyan-400">.</span>
        </Link>

        <ul className="flex items-center gap-6 text-sm">
          <li><Link href="/" className="hover:text-cyan-400">Home</Link></li>

          <li
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button className="hover:text-cyan-400">Notícias ▾</button>
            {open && (
              <ul className="absolute left-0 top-full mt-2 w-48 rounded-md bg-slate-800 py-2 shadow-lg">
                <li><Link href="/news?cat=technology" className="block px-4 py-2 hover:bg-slate-700">Tecnologia</Link></li>
                <li><Link href="/news?cat=business" className="block px-4 py-2 hover:bg-slate-700">Negócios</Link></li>
                <li><Link href="/news?cat=science" className="block px-4 py-2 hover:bg-slate-700">Ciência</Link></li>
                <li><Link href="/news?cat=health" className="block px-4 py-2 hover:bg-slate-700">Saúde</Link></li>
              </ul>
            )}
          </li>

          <li><Link href="/blog" className="hover:text-cyan-400">Blog</Link></li>

          {currentUser ? (
            <>
              <li className="text-cyan-400">Bem-vindo, {currentUser.name}</li>
              <li><button onClick={logout} className="rounded bg-red-600 px-8 py-2 hover:bg-red-700">Sair</button></li>
            </>
          ) : (
            <>
              <li><Link href="/login" className="hover:text-cyan-400">Login</Link></li>
              <li><Link href="/register" className="rounded bg-cyan-500 px-4 py-3 hover:bg-cyan-600 text-white">Cadastro</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
