"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setStatus("error");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-medium">
          Senha
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-700">E-mail ou senha incorretos.</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
      >
        {status === "sending" ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
