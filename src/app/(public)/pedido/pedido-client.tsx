"use client";

import { useActionState, useMemo, useState } from "react";
import { formatBRL, buildTimeSlots, formatPhoneInput, nextPickupDaysISO, whatsappLink } from "@/lib/format";
import type { ItemPedido, Produto } from "@/types/database";
import { criarPedido, type PedidoState } from "./actions";

const initialState: PedidoState = { status: "idle" };

export function PedidoClient({
  produtos,
  pickupStart,
  pickupEnd,
  pickupIntervalMinutes,
  pickupDays,
  whatsappNumber,
  endereco,
}: {
  produtos: Produto[];
  pickupStart: string;
  pickupEnd: string;
  pickupIntervalMinutes: number;
  pickupDays: number[];
  whatsappNumber: string;
  endereco: string;
}) {
  const dias = useMemo(() => nextPickupDaysISO(pickupDays), [pickupDays]);

  const [quantidades, setQuantidades] = useState<Record<string, number>>({});
  const [data, setData] = useState(() => dias[0]?.iso ?? "");
  const [horario, setHorario] = useState("");
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [state, formAction, isPending] = useActionState(criarPedido, initialState);

  const mapsUrl = endereco
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`
    : null;
  const horarios = useMemo(
    () => buildTimeSlots(pickupStart, pickupEnd, pickupIntervalMinutes),
    [pickupStart, pickupEnd, pickupIntervalMinutes],
  );

  const itens: ItemPedido[] = useMemo(
    () =>
      produtos
        .filter((p) => (quantidades[p.id] ?? 0) > 0)
        .map((p) => ({
          produto_id: p.id,
          nome: p.nome,
          quantidade: quantidades[p.id],
          preco_unitario: p.preco,
        })),
    [produtos, quantidades],
  );

  const total = itens.reduce((acc, item) => acc + item.quantidade * item.preco_unitario, 0);

  function setQuantidade(id: string, value: number) {
    setQuantidades((prev) => ({ ...prev, [id]: Math.max(0, value) }));
  }

  if (state.status === "success") {
    const horarioLabel = `${dias.find((d) => d.iso === data)?.label ?? data} às ${horario}`;
    const linhas = itens.map((i) => `- ${i.quantidade}x ${i.nome} (${formatBRL(i.quantidade * i.preco_unitario)})`);
    const mensagem = [
      `Olá! Quero confirmar meu pedido na Roots Bakery:`,
      ...linhas,
      `Total: ${formatBRL(total)}`,
      `Retirada: ${horarioLabel}`,
      `Nome: ${nome}`,
    ].join("\n");
    const link = whatsappLink(whatsappNumber, mensagem);

    return (
      <div className="rounded-2xl border border-dourado/30 bg-white/70 p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-terracota-escuro">
          Pedido registrado!
        </h2>
        <p className="mt-2 text-texto/80">
          Agora confirme seu pedido pelo WhatsApp para que a padaria possa prepará-lo.
        </p>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro"
          >
            Confirmar no WhatsApp
          </a>
        ) : (
          <p className="mt-4 text-sm italic text-texto/60">
            [Número de WhatsApp da padaria ainda não cadastrado — a padaria entrará em contato]
          </p>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-10">
      <section>
        <h2 className="mb-4 font-display text-xl font-semibold">Escolha os itens</h2>
        {produtos.length === 0 ? (
          <p className="rounded-xl border border-dourado/30 bg-white/50 p-6 text-center italic text-texto/60">
            [Nenhum produto disponível no momento]
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-dourado/20 rounded-2xl border border-dourado/20 bg-white/60">
            {produtos.map((produto) => (
              <div key={produto.id} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-medium">{produto.nome}</p>
                  <p className="text-sm text-texto/60">{formatBRL(produto.preco)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantidade(produto.id, (quantidades[produto.id] ?? 0) - 1)}
                    className="h-8 w-8 rounded-full border border-dourado/40 text-lg leading-none hover:bg-creme-escuro"
                    aria-label="Diminuir quantidade"
                  >
                    −
                  </button>
                  <span className="w-6 text-center">{quantidades[produto.id] ?? 0}</span>
                  <button
                    type="button"
                    onClick={() => setQuantidade(produto.id, (quantidades[produto.id] ?? 0) + 1)}
                    className="h-8 w-8 rounded-full border border-dourado/40 text-lg leading-none hover:bg-creme-escuro"
                    aria-label="Aumentar quantidade"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold">Retirada</h2>

        {endereco && (
          <div className="flex flex-col gap-1 rounded-xl border border-dourado/30 bg-white/70 p-4">
            <p className="text-sm font-medium text-texto/60">Local de retirada</p>
            <p className="font-display text-lg font-semibold text-terracota-escuro">{endereco}</p>
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block w-fit text-sm font-medium text-terracota underline underline-offset-2 hover:text-terracota-escuro"
              >
                Ver no mapa
              </a>
            )}
          </div>
        )}

        {dias.length === 0 ? (
          <p className="rounded-xl border border-dourado/30 bg-white/50 p-4 text-center italic text-texto/60">
            [Nenhum dia de retirada configurado — fale com a padaria pelo WhatsApp]
          </p>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 flex-col gap-1">
              <label htmlFor="data" className="text-sm font-medium">
                Data
              </label>
              <select
                id="data"
                value={data}
                onChange={(e) => setData(e.target.value)}
                className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
              >
                {dias.map((d) => (
                  <option key={d.iso} value={d.iso}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <label htmlFor="horario" className="text-sm font-medium">
                Horário
              </label>
              <select
                id="horario"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
                required
                className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
              >
                <option value="">Selecione...</option>
                {horarios.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
        {/* -03:00 fixo: horário de Brasília, sem horário de verão desde 2019 */}
        <input
          type="hidden"
          name="horario_retirada"
          value={data && horario ? `${data}T${horario}:00-03:00` : ""}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold">Seus dados</h2>
        <div className="flex flex-col gap-1">
          <label htmlFor="cliente_nome" className="text-sm font-medium">
            Nome completo
          </label>
          <input
            id="cliente_nome"
            name="cliente_nome"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="cliente_whatsapp" className="text-sm font-medium">
            WhatsApp
          </label>
          <input
            id="cliente_whatsapp"
            name="cliente_whatsapp"
            type="tel"
            placeholder="(11) 91234-5678"
            maxLength={15}
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(formatPhoneInput(e.target.value))}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
      </section>

      <input type="hidden" name="itens" value={JSON.stringify(itens)} />

      <div className="flex items-center justify-between rounded-2xl border border-dourado/30 bg-white/70 p-5">
        <span className="font-display text-lg font-semibold">Total</span>
        <span className="font-display text-xl font-semibold text-terracota-escuro">
          {formatBRL(total)}
        </span>
      </div>

      {state.status === "error" && <p className="text-sm text-red-700">{state.message}</p>}

      <button
        type="submit"
        disabled={isPending || itens.length === 0}
        className="rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
      >
        {isPending ? "Enviando..." : "Confirmar pedido"}
      </button>
    </form>
  );
}
