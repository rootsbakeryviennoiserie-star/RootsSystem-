import { createClient } from "@/lib/supabase/server";
import { ProdutoForm } from "./produto-form";
import { ProdutoRow } from "./produto-row";

export default async function AdminCardapioPage() {
  const supabase = await createClient();
  const { data: produtos } = await supabase
    .from("produtos")
    .select("*")
    .order("nome", { ascending: true });

  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-display text-2xl font-semibold">Cardápio</h1>

      <section>
        <h2 className="mb-3 font-display text-lg font-semibold">Novo produto</h2>
        <div className="max-w-md rounded-2xl border border-dourado/30 bg-white/70 p-4 sm:p-5">
          <ProdutoForm />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="font-display text-lg font-semibold">Produtos cadastrados</h2>
          {produtos && produtos.length > 0 && (
            <span className="rounded-full bg-creme-escuro px-2.5 py-0.5 text-xs font-medium text-texto/60">
              {produtos.length}
            </span>
          )}
        </div>
        {!produtos || produtos.length === 0 ? (
          <p className="text-texto/60">Nenhum produto cadastrado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <ProdutoRow key={produto.id} produto={produto} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
