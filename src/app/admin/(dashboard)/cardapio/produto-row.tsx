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
      <div className="col-span-full rounded-2xl border border-dourado/30 bg-white/70 p-4">
        <ProdutoForm produto={produto} onDone={() => setEditing(false)} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-dourado/20 bg-white/70 p-4 transition hover:border-dourado/40">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display font-semibold leading-snug">{produto.nome}</p>
          <p className="mt-0.5 text-sm font-medium text-terracota-escuro">
            {formatBRL(produto.preco)}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            produto.disponivel
              ? "bg-dourado/20 text-terracota-escuro"
              : "bg-texto/10 text-texto/50"
          }`}
        >
          {produto.disponivel ? "Disponível" : "Indisponível"}
        </span>
      </div>

      {produto.descricao && <p className="text-sm text-texto/60">{produto.descricao}</p>}

      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await alternarDisponibilidade(produto.id, !produto.disponivel);
              router.refresh();
            })
          }
          className="rounded-full border border-dourado/40 px-3 py-1.5 text-xs font-medium transition hover:bg-creme-escuro disabled:opacity-60"
        >
          {produto.disponivel ? "Desativar" : "Ativar"}
        </button>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="rounded-full border border-dourado/40 px-3 py-1.5 text-xs font-medium transition hover:bg-creme-escuro"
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
          className="ml-auto rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-60"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}
