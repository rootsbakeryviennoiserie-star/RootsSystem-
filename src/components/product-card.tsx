import { formatBRL } from "@/lib/format";
import type { Produto } from "@/types/database";

export function ProductCard({ produto }: { produto: Produto }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-dourado/20 bg-white/60 shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-creme-escuro">
        {produto.foto_url ? (
          // eslint-disable-next-line @next/next/no-img-element -- URLs de foto são arbitrárias (upload do admin ou link colado)
          <img
            src={produto.foto_url}
            alt={produto.nome}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-center text-sm italic text-texto/40">
            [Foto do produto — em breve]
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display text-lg font-semibold">{produto.nome}</h3>
        {produto.descricao && (
          <p className="text-sm text-texto/70">{produto.descricao}</p>
        )}
        <p className="mt-auto pt-2 font-display text-lg font-semibold text-terracota-escuro">
          {formatBRL(produto.preco)}
        </p>
      </div>
    </div>
  );
}
