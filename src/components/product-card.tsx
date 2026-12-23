import { formatBRL } from "@/lib/format";
import { WheatIcon } from "@/components/wheat-icon";
import type { Produto } from "@/types/database";

export function ProductCard({ produto }: { produto: Produto }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-dourado/25 bg-white/70 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-texto">{produto.nome}</h3>
        <WheatIcon className="mt-0.5 h-4 w-4 shrink-0 text-dourado/70" />
      </div>
      {produto.descricao && <p className="text-sm text-texto/70">{produto.descricao}</p>}
      <p className="mt-auto pt-2 font-display text-lg font-semibold text-terracota-escuro">
        {formatBRL(produto.preco)}
      </p>
    </div>
  );
}
