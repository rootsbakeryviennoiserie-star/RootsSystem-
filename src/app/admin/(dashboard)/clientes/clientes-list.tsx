"use client";

import { useMemo, useState } from "react";
import type { Cliente } from "@/types/database";

export function ClientesList({ clientes }: { clientes: Cliente[] }) {
  const [busca, setBusca] = useState("");

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return clientes;
    return clientes.filter(
      (c) =>
        c.nome_completo.toLowerCase().includes(termo) ||
        c.whatsapp.toLowerCase().includes(termo) ||
        (c.email ?? "").toLowerCase().includes(termo),
    );
  }, [clientes, busca]);

  return (
    <div className="flex flex-col gap-3">
      <input
        type="search"
        placeholder="Buscar por nome, WhatsApp ou e-mail..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="max-w-sm rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
      />

      {filtrados.length === 0 ? (
        <p className="text-texto/60">Nenhum cliente encontrado.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-dourado/20 bg-white/60">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-dourado/20 text-texto/60">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">WhatsApp</th>
                <th className="px-4 py-3">E-mail</th>
                <th className="px-4 py-3">Estrelas</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((c) => (
                <tr key={c.id} className="border-b border-dourado/10 last:border-0">
                  <td className="px-4 py-3 font-medium">{c.nome_completo}</td>
                  <td className="px-4 py-3">{c.whatsapp}</td>
                  <td className="px-4 py-3">{c.email ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className="text-dourado">{"★".repeat(c.estrelas)}</span>
                    <span className="text-texto/20">{"★".repeat(Math.max(0, 10 - c.estrelas))}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
