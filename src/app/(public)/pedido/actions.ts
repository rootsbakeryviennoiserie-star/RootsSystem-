"use server";

import { createClient } from "@/lib/supabase/server";
import type { ItemPedido } from "@/types/database";

export type PedidoState = { status: "idle" | "success" | "error"; message?: string };

type ItemBruto = { produto_id?: unknown; quantidade?: unknown };

const QUANTIDADE_MAXIMA = 50;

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

  let itensBrutos: ItemBruto[] = [];
  try {
    itensBrutos = JSON.parse(itensRaw);
  } catch {
    return { status: "error", message: "Carrinho inválido." };
  }

  if (!Array.isArray(itensBrutos) || itensBrutos.length === 0) {
    return { status: "error", message: "Seu carrinho está vazio." };
  }

  // Nunca confiar em preço/nome vindos do client: só produto_id e quantidade
  // passam adiante, e são validados antes de qualquer consulta ao banco.
  const quantidadesPorProduto = new Map<string, number>();
  for (const item of itensBrutos) {
    const produtoId = typeof item.produto_id === "string" ? item.produto_id : null;
    const quantidade = Number(item.quantidade);

    if (!produtoId) {
      return { status: "error", message: "Carrinho inválido." };
    }
    if (!Number.isInteger(quantidade) || quantidade <= 0 || quantidade > QUANTIDADE_MAXIMA) {
      return {
        status: "error",
        message: `Quantidade inválida para um dos itens (deve ser um número inteiro entre 1 e ${QUANTIDADE_MAXIMA}).`,
      };
    }
    quantidadesPorProduto.set(produtoId, (quantidadesPorProduto.get(produtoId) ?? 0) + quantidade);
  }

  const produtoIds = [...quantidadesPorProduto.keys()];
  const supabase = await createClient();
  const { data: produtos, error: produtosError } = await supabase
    .from("produtos")
    .select("id, nome, preco, disponivel")
    .in("id", produtoIds);

  if (produtosError) {
    return { status: "error", message: "Não foi possível validar o carrinho. Tente novamente." };
  }

  const produtosPorId = new Map((produtos ?? []).map((p) => [p.id, p]));

  const indisponivel = produtoIds.some((id) => {
    const produto = produtosPorId.get(id);
    return !produto || !produto.disponivel;
  });
  if (indisponivel) {
    return {
      status: "error",
      message: "Um dos itens não está mais disponível. Atualize a página e tente de novo.",
    };
  }

  const itens: ItemPedido[] = produtoIds.map((id) => {
    const produto = produtosPorId.get(id)!;
    const quantidade = quantidadesPorProduto.get(id)!;
    return {
      produto_id: produto.id,
      nome: produto.nome,
      quantidade,
      preco_unitario: produto.preco,
    };
  });

  const total = itens.reduce((acc, item) => acc + item.quantidade * item.preco_unitario, 0);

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
