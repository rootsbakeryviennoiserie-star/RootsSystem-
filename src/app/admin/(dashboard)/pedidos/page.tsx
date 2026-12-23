import { createClient } from "@/lib/supabase/server";
import { formatBRL } from "@/lib/format";
import type { ItemPedido } from "@/types/database";
import { PedidoActions } from "./pedido-actions";

const statusLabel: Record<string, string> = {
  novo: "Novo",
  retirado: "Retirado",
  cancelado: "Cancelado",
};

const statusClass: Record<string, string> = {
  novo: "bg-dourado/20 text-terracota-escuro",
  retirado: "bg-green-100 text-green-800",
  cancelado: "bg-texto/10 text-texto/50",
};

export default async function AdminPedidosPage() {
  const supabase = await createClient();
  const { data: pedidos } = await supabase
    .from("pedidos")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-2xl font-semibold">Pedidos</h1>

      {!pedidos || pedidos.length === 0 ? (
        <p className="text-texto/60">Nenhum pedido registrado ainda.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {pedidos.map((pedido) => {
            const itens = (pedido.itens as unknown as ItemPedido[]) ?? [];
            return (
              <div key={pedido.id} className="rounded-2xl border border-dourado/20 bg-white/60 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{pedido.cliente_nome}</p>
                    <p className="text-sm text-texto/60">{pedido.cliente_whatsapp}</p>
                    {pedido.horario_retirada && (
                      <p className="text-sm text-texto/60">
                        Retirada:{" "}
                        {new Date(pedido.horario_retirada).toLocaleString("pt-BR", {
                          dateStyle: "short",
                          timeStyle: "short",
                          timeZone: "America/Sao_Paulo",
                        })}
                      </p>
                    )}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusClass[pedido.status] ?? ""}`}
                  >
                    {statusLabel[pedido.status] ?? pedido.status}
                  </span>
                </div>

                <ul className="mt-3 flex flex-col gap-1 text-sm text-texto/80">
                  {itens.map((item, i) => (
                    <li key={i}>
                      {item.quantidade}x {item.nome} — {formatBRL(item.quantidade * item.preco_unitario)}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between">
                  <p className="font-display font-semibold text-terracota-escuro">
                    Total: {formatBRL(pedido.total)}
                  </p>
                  <PedidoActions id={pedido.id} status={pedido.status} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
