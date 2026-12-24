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

  const cardsHoje = [
    { label: "Pedidos hoje", value: pedidosHoje.length, icon: "pedidos" as const },
    { label: "Total hoje", value: formatBRL(totalHoje), icon: "dinheiro" as const },
  ];
  const cardsSemana = [
    { label: "Pedidos na semana", value: pedidos.length, icon: "pedidos" as const },
    { label: "Total na semana", value: formatBRL(totalSemana), icon: "dinheiro" as const },
    { label: "Clientes novos", value: clientesNovos?.length ?? 0, icon: "clientes" as const },
  ];

  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-display text-2xl font-semibold">Dashboard</h1>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-texto/50">Hoje</h2>
        <div className="grid grid-cols-2 gap-4">
          {cardsHoje.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-texto/50">Esta semana</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cardsSemana.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-semibold">Produtos mais pedidos (semana)</h2>
        {maisPedidos.length === 0 ? (
          <p className="text-texto/60">Nenhum pedido registrado nesta semana ainda.</p>
        ) : (
          <ol className="flex flex-col divide-y divide-dourado/20 rounded-2xl border border-dourado/20 bg-white/70">
            {maisPedidos.map((p, i) => (
              <li key={p.nome} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <span className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-creme-escuro font-display text-xs font-semibold text-terracota-escuro">
                    {i + 1}
                  </span>
                  {p.nome}
                </span>
                <span className="shrink-0 font-display font-semibold text-terracota-escuro">
                  {p.quantidade}x
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

const ICONS = {
  pedidos: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 3h8l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 0v4h4M9 11h6M9 14.5h6M9 18h3.5"
    />
  ),
  dinheiro: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 7h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Zm0 0 2-3h14l2 3M12 10.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
    />
  ),
  clientes: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0"
    />
  ),
};

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: keyof typeof ICONS;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-dourado/30 bg-white/70 p-4 sm:p-5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-creme-escuro text-terracota-escuro">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.75">
          {ICONS[icon]}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-sm text-texto/60">{label}</p>
        <p className="mt-0.5 font-display text-2xl font-semibold text-terracota-escuro">{value}</p>
      </div>
    </div>
  );
}
