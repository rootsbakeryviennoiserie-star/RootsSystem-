"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { atualizarStatusPedido } from "./actions";

export function PedidoActions({ id, status }: { id: string; status: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  if (status !== "novo") return null;

  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await atualizarStatusPedido(id, "retirado");
            router.refresh();
          })
        }
        className="rounded-full bg-terracota px-3 py-1 text-xs font-medium text-creme hover:bg-terracota-escuro disabled:opacity-60"
      >
        Marcar como retirado
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await atualizarStatusPedido(id, "cancelado");
            router.refresh();
          })
        }
        className="rounded-full border border-red-300 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-60"
      >
        Cancelar
      </button>
    </div>
  );
}
