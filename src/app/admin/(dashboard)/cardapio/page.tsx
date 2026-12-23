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
        <div className="max-w-md rounded-2xl border border-dourado/30 bg-white/70 p-4">
          <ProdutoForm />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg font-semibold">Produtos cadastrados</h2>
        {!produtos || produtos.length === 0 ? (
          <p className="text-texto/60">Nenhum produto cadastrado ainda.</p>
        ) : (
          produtos.map((produto) => <ProdutoRow key={produto.id} produto={produto} />)
        )}
      </section>
    </div>
  );
}
