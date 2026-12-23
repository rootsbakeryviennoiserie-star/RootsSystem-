"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { formatBRL } from "@/lib/format";
import type { Produto } from "@/types/database";
import { alternarDisponibilidade, excluirProduto } from "./actions";
import { ProdutoForm } from "./produto-form";

export function ProdutoRow({ produto }: { produto: Produto }) {
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  if (editing) {
    return (
      <div className="rounded-2xl border border-dourado/30 bg-white/70 p-4">
        <ProdutoForm produto={produto} onDone={() => setEditing(false)} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-dourado/20 bg-white/60 p-4">
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-creme-escuro">
          {produto.foto_url && (
            // eslint-disable-next-line @next/next/no-img-element -- URL arbitrária (upload ou link colado)
            <img src={produto.foto_url} alt={produto.nome} className="h-full w-full object-cover" />
          )}
        </div>
        <div>
          <p className="font-medium">{produto.nome}</p>
          <p className="text-sm text-texto/60">{formatBRL(produto.preco)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            produto.disponivel ? "bg-dourado/20 text-terracota-escuro" : "bg-texto/10 text-texto/50"
          }`}
        >
          {produto.disponivel ? "Disponível" : "Indisponível"}
        </span>
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await alternarDisponibilidade(produto.id, !produto.disponivel);
              router.refresh();
            })
          }
          className="rounded-full border border-dourado/40 px-3 py-1 text-xs font-medium hover:bg-creme-escuro"
        >
          {produto.disponivel ? "Desativar" : "Ativar"}
        </button>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="rounded-full border border-dourado/40 px-3 py-1 text-xs font-medium hover:bg-creme-escuro"
        >
          Editar
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => {
            if (confirm(`Remover "${produto.nome}" do cardápio?`)) {
              startTransition(async () => {
                await excluirProduto(produto.id);
                router.refresh();
              });
            }
          }}
          className="rounded-full border border-red-300 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
