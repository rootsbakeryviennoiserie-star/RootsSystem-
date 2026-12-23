"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ProdutoFormState = { status: "idle" | "success" | "error"; message?: string };

export async function salvarProduto(
  _prevState: ProdutoFormState,
  formData: FormData,
): Promise<ProdutoFormState> {
  const id = String(formData.get("id") ?? "").trim();
  const nome = String(formData.get("nome") ?? "").trim();
  const descricao = String(formData.get("descricao") ?? "").trim();
  const preco = Number(formData.get("preco"));
  const fotoUrl = String(formData.get("foto_url") ?? "").trim();
  const disponivel = formData.get("disponivel") === "on";

  if (!nome || Number.isNaN(preco) || preco < 0) {
    return { status: "error", message: "Preencha nome e um preço válido." };
  }

  const supabase = await createClient();
  const payload = {
    nome,
    descricao: descricao || null,
    preco,
    foto_url: fotoUrl || null,
    disponivel,
  };

  const { error } = id
    ? await supabase.from("produtos").update(payload).eq("id", id)
    : await supabase.from("produtos").insert(payload);

  if (error) {
    return { status: "error", message: "Não foi possível salvar o produto." };
  }

  revalidatePath("/admin/cardapio");
  revalidatePath("/");
  revalidatePath("/pedido");
  return { status: "success" };
}

export async function alternarDisponibilidade(id: string, disponivel: boolean) {
  const supabase = await createClient();
  await supabase.from("produtos").update({ disponivel }).eq("id", id);
  revalidatePath("/admin/cardapio");
  revalidatePath("/");
  revalidatePath("/pedido");
}

export async function excluirProduto(id: string) {
  const supabase = await createClient();
  await supabase.from("produtos").delete().eq("id", id);
  revalidatePath("/admin/cardapio");
  revalidatePath("/");
  revalidatePath("/pedido");
}
