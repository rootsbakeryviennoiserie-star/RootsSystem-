"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function atualizarStatusPedido(id: string, status: "retirado" | "cancelado" | "novo") {
  const supabase = await createClient();
  await supabase.from("pedidos").update({ status }).eq("id", id);
  revalidatePath("/admin/pedidos");
  revalidatePath("/admin");
}
