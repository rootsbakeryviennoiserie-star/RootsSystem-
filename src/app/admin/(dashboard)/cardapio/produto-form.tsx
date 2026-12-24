"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Produto } from "@/types/database";
import { salvarProduto } from "./actions";

export function ProdutoForm({
  produto,
  onDone,
}: {
  produto?: Produto;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await salvarProduto({ status: "idle" }, formData);
      if (result.status === "error") {
        setError(result.message ?? "Erro ao salvar.");
        return;
      }
      router.refresh();
      if (!produto) {
        formRef.current?.reset();
      }
      onDone?.();
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3">
      {produto && <input type="hidden" name="id" value={produto.id} />}

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Nome</label>
        <input
          name="nome"
          defaultValue={produto?.nome}
          required
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Descrição</label>
        <textarea
          name="descricao"
          defaultValue={produto?.descricao ?? ""}
          rows={2}
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Preço (R$)</label>
        <input
          name="preco"
          type="number"
          step="0.01"
          min="0"
          defaultValue={produto?.preco}
          required
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="disponivel" defaultChecked={produto?.disponivel ?? true} />
        Disponível no cardápio
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-terracota px-5 py-2 text-sm font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
        >
          {isPending ? "Salvando..." : produto ? "Salvar alterações" : "Adicionar produto"}
        </button>
        {produto && onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-full border border-dourado/40 px-5 py-2 text-sm font-medium hover:bg-creme-escuro"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
