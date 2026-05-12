"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
/*import { useAuth } from "@/src/hooks/useAuth";*/
import { useAuth } from "../src/hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = login(email, password);
    if (res.ok) router.push("/");
    else setMsg(res.error ?? "Erro");
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="mb-6 text-3xl font-bold">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-6 shadow-md">
        <input className="w-full rounded border p-2 text-black" type="email" placeholder="Email"
               value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded border p-2 text-black" type="password" placeholder="Senha"
               value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="w-full rounded bg-cyan-600 py-2 text-white hover:bg-cyan-700">Entrar</button>
        {msg && <p className="text-center text-sm text-red-600">{msg}</p>}
      </form>
    </section>
  );
}
