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
    <div className="flex flex-col overflow-hidden rounded-2xl border border-dourado/20 bg-white/70 transition hover:border-dourado/40">
      <div className="relative aspect-[4/3] w-full bg-creme-escuro">
        {produto.foto_url ? (
          // eslint-disable-next-line @next/next/no-img-element -- URL arbitrária (upload ou link colado)
          <img src={produto.foto_url} alt={produto.nome} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-dourado/50">
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 11 5-5 3 3 4-5 4 5"
              />
              <circle cx="8" cy="9" r="1.3" fill="currentColor" stroke="none" />
            </svg>
          </div>
        )}
        <span
          className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-xs font-medium shadow-sm ${
            produto.disponivel
              ? "bg-white/90 text-terracota-escuro"
              : "bg-white/90 text-texto/50"
          }`}
        >
          {produto.disponivel ? "Disponível" : "Indisponível"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="font-display font-semibold leading-snug">{produto.nome}</p>
          <p className="mt-0.5 text-sm font-medium text-terracota-escuro">
            {formatBRL(produto.preco)}
          </p>
        </div>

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
    </div>
  );
}
