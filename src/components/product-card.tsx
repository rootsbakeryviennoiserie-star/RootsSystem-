import { formatBRL } from "@/lib/format";
import type { Produto } from "@/types/database";

export function ProductCard({ produto }: { produto: Produto }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-dourado/25 bg-white/70 px-4 py-3 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display font-semibold text-texto">{produto.nome}</h3>
        <span className="shrink-0 font-display font-semibold text-terracota-escuro">
          {formatBRL(produto.preco)}
        </span>
      </div>
      {produto.descricao && <p className="text-sm text-texto/60">{produto.descricao}</p>}
    </div>
  );
}
