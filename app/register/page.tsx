"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
/*import { useAuth } from "@/src/hooks/useAuth";*/
import { useAuth } from "../src/hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = register(form);
    if (res.ok) {
      setMsg("Cadastro realizado! Redirecionando...");
      setTimeout(() => router.push("/login"), 1000);
    } else setMsg(res.error ?? "Erro");
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="mb-6 text-3xl font-bold">Cadastro</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-6 shadow-md">
        <input className="w-full rounded border p-2 text-black" placeholder="Nome"
               value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full rounded border p-2 text-black" type="email" placeholder="Email"
               value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="w-full rounded border p-2 text-black" type="password" placeholder="Senha"
               value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="w-full rounded bg-cyan-600 py-2 text-white hover:bg-cyan-700">Cadastrar</button>
        {msg && <p className="text-center text-sm">{msg}</p>}
      </form>
    </section>
  );
}
