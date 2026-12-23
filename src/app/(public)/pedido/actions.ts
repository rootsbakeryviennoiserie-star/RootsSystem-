"use server";

import { createClient } from "@/lib/supabase/server";
import type { ItemPedido } from "@/types/database";

export type PedidoState = { status: "idle" | "success" | "error"; message?: string };

export async function criarPedido(
  _prevState: PedidoState,
  formData: FormData,
): Promise<PedidoState> {
  const clienteNome = String(formData.get("cliente_nome") ?? "").trim();
  const clienteWhatsapp = String(formData.get("cliente_whatsapp") ?? "").trim();
  const horarioRetirada = String(formData.get("horario_retirada") ?? "").trim();
  const itensRaw = String(formData.get("itens") ?? "[]");

  if (!clienteNome || !clienteWhatsapp) {
    return { status: "error", message: "Preencha seu nome e WhatsApp." };
  }
  if (!horarioRetirada) {
    return { status: "error", message: "Selecione data e horário de retirada." };
  }

  let itens: ItemPedido[] = [];
  try {
    itens = JSON.parse(itensRaw);
  } catch {
    return { status: "error", message: "Carrinho inválido." };
  }

  if (!Array.isArray(itens) || itens.length === 0) {
    return { status: "error", message: "Seu carrinho está vazio." };
  }

  const total = itens.reduce((acc, item) => acc + item.quantidade * item.preco_unitario, 0);

  const supabase = await createClient();
  const { error } = await supabase.from("pedidos").insert({
    cliente_nome: clienteNome,
    cliente_whatsapp: clienteWhatsapp,
    itens,
    total,
    horario_retirada: horarioRetirada,
    status: "novo",
  });

  if (error) {
    return { status: "error", message: "Não foi possível registrar o pedido. Tente novamente." };
  }

  return { status: "success" };
}
