"use server";

import { createClient } from "@/lib/supabase/server";

export type CadastroState = { status: "idle" | "success" | "error"; message?: string };

export async function cadastrarCliente(
  _prevState: CadastroState,
  formData: FormData,
): Promise<CadastroState> {
  const nomeCompleto = String(formData.get("nome_completo") ?? "").trim();
  const whatsapp = String(formData.get("whatsapp") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (!nomeCompleto || !whatsapp) {
    return { status: "error", message: "Preencha nome completo e WhatsApp." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("clientes").insert({
    nome_completo: nomeCompleto,
    whatsapp,
    email: email || null,
  });

  if (error) {
    return { status: "error", message: "Não foi possível concluir o cadastro. Tente novamente." };
  }

  return { status: "success" };
}
