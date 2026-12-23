import { createClient } from "@/lib/supabase/server";
import { CadastroForm } from "@/app/(public)/cadastro/cadastro-form";
import { ClientesList } from "./clientes-list";

export default async function AdminClientesPage() {
  const supabase = await createClient();
  const { data: clientes } = await supabase
    .from("clientes")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-display text-2xl font-semibold">Clientes</h1>

      <section>
        <h2 className="mb-3 font-display text-lg font-semibold">Cadastro manual</h2>
        <div className="max-w-md rounded-2xl border border-dourado/30 bg-white/70 p-4">
          <CadastroForm />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-lg font-semibold">Todos os clientes</h2>
        <ClientesList clientes={clientes ?? []} />
      </section>
    </div>
  );
}
