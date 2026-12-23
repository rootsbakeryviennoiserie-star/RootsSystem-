import { formatBRL } from "@/lib/format";
import type { Produto } from "@/types/database";

export function ProductCard({ produto }: { produto: Produto }) {
  return (
    <div className="flex flex-col gap-1.5 py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-lg font-semibold text-texto">{produto.nome}</h3>
        <span className="shrink-0 font-display text-lg font-semibold text-terracota-escuro">
          {formatBRL(produto.preco)}
        </span>
      </div>
      {produto.descricao && <p className="text-sm text-texto/60">{produto.descricao}</p>}
    </div>
  );
}
