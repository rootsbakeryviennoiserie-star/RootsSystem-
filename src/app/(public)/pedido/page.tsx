import { getProdutosDisponiveis, getSettings } from "@/lib/data";
import { PedidoClient } from "./pedido-client";

export default async function PedidoPage() {
  const [produtos, settings] = await Promise.all([getProdutosDisponiveis(), getSettings()]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="mb-8 text-center font-display text-3xl font-semibold text-terracota-escuro">
        Fazer pedido
      </h1>
      <PedidoClient
        produtos={produtos}
        pickupStart={settings.pickup_start}
        pickupEnd={settings.pickup_end}
        pickupIntervalMinutes={settings.pickup_interval_minutes}
        pickupDays={settings.pickup_days}
        whatsappNumber={settings.whatsapp_number}
        endereco={settings.endereco}
      />
    </div>
  );
}
