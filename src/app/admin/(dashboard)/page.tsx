import { createClient } from "@/lib/supabase/server";
import { formatBRL } from "@/lib/format";
import type { ItemPedido } from "@/types/database";

// Usa o fuso de Brasília para definir "hoje"/"semana", independente do
// timezone do servidor (serverless costuma rodar em UTC).
function hojeEmSaoPaulo(): Date {
  const isoHoje = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  return new Date(`${isoHoje}T00:00:00-03:00`);
}

function startOfToday(): Date {
  return hojeEmSaoPaulo();
}

function startOfWeek(): Date {
  const d = startOfToday();
  const day = d.getUTCDay();
  d.setUTCDate(d.getUTCDate() - day);
  return d;
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const inicioSemana = startOfWeek();
  const inicioHoje = startOfToday();

  const [{ data: pedidosSemana }, { data: clientesNovos }] = await Promise.all([
    supabase
      .from("pedidos")
      .select("*")
      .gte("created_at", inicioSemana.toISOString())
      .order("created_at", { ascending: false }),
    supabase.from("clientes").select("id").gte("created_at", inicioSemana.toISOString()),
  ]);

  const pedidos = pedidosSemana ?? [];
  const pedidosHoje = pedidos.filter((p) => new Date(p.created_at) >= inicioHoje);

  const totalSemana = pedidos.reduce((acc, p) => acc + p.total, 0);
  const totalHoje = pedidosHoje.reduce((acc, p) => acc + p.total, 0);

  const contagemProdutos = new Map<string, { nome: string; quantidade: number }>();
  for (const pedido of pedidos) {
    const itens = (pedido.itens as unknown as ItemPedido[]) ?? [];
    for (const item of itens) {
      const atual = contagemProdutos.get(item.produto_id) ?? { nome: item.nome, quantidade: 0 };
      atual.quantidade += item.quantidade;
      contagemProdutos.set(item.produto_id, atual);
    }
  }
  const maisPedidos = [...contagemProdutos.values()]
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, 5);

  const cards = [
    { label: "Pedidos hoje", value: pedidosHoje.length },
    { label: "Total hoje", value: formatBRL(totalHoje) },
    { label: "Pedidos na semana", value: pedidos.length },
    { label: "Total na semana", value: formatBRL(totalSemana) },
    { label: "Clientes novos na semana", value: clientesNovos?.length ?? 0 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-display text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-dourado/30 bg-white/70 p-5">
            <p className="text-sm text-texto/60">{card.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-terracota-escuro">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 font-display text-xl font-semibold">Produtos mais pedidos (semana)</h2>
        {maisPedidos.length === 0 ? (
          <p className="text-texto/60">Nenhum pedido registrado nesta semana ainda.</p>
        ) : (
          <ol className="flex flex-col gap-2">
            {maisPedidos.map((p, i) => (
              <li
                key={p.nome}
                className="flex items-center justify-between rounded-xl border border-dourado/20 bg-white/60 px-4 py-3"
              >
                <span>
                  {i + 1}. {p.nome}
                </span>
                <span className="font-medium">{p.quantidade}x</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
