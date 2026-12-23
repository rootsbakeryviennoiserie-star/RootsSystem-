"use client";

import { useActionState } from "react";
import type { Settings } from "@/types/database";
import { salvarConfiguracoes, type ConfigState } from "./actions";

const initialState: ConfigState = { status: "idle" };

export function ConfiguracoesForm({ settings }: { settings: Settings }) {
  const [state, formAction, isPending] = useActionState(salvarConfiguracoes, initialState);

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-8">
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold">Horário de retirada</h2>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex flex-1 flex-col gap-1">
            <label className="text-sm font-medium">Início</label>
            <input
              type="time"
              name="pickup_start"
              defaultValue={settings.pickup_start?.slice(0, 5)}
              required
              className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
            />
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <label className="text-sm font-medium">Fim</label>
            <input
              type="time"
              name="pickup_end"
              defaultValue={settings.pickup_end?.slice(0, 5)}
              required
              className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
            />
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <label className="text-sm font-medium">Intervalo (min)</label>
            <input
              type="number"
              name="pickup_interval_minutes"
              min="5"
              step="5"
              defaultValue={settings.pickup_interval_minutes}
              required
              className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold">Contato</h2>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">WhatsApp do negócio (com DDD)</label>
          <input
            name="whatsapp_number"
            defaultValue={settings.whatsapp_number}
            placeholder="(11) 91234-5678"
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Endereço</label>
          <input
            name="endereco"
            defaultValue={settings.endereco}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Instagram (@usuário)</label>
          <input
            name="instagram_handle"
            defaultValue={settings.instagram_handle}
            placeholder="@rootsbakery"
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold">Sobre a padaria (home)</h2>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Título</label>
          <input
            name="about_title"
            defaultValue={settings.about_title}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Texto</label>
          <textarea
            name="about_text"
            defaultValue={settings.about_text}
            rows={4}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">URL da foto</label>
          <input
            type="url"
            name="about_photo_url"
            defaultValue={settings.about_photo_url ?? ""}
            className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
          />
        </div>
      </section>

      {state.status === "error" && <p className="text-sm text-red-700">{state.message}</p>}
      {state.status === "success" && (
        <p className="text-sm text-green-700">Configurações salvas com sucesso.</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
      >
        {isPending ? "Salvando..." : "Salvar configurações"}
      </button>
    </form>
  );
}
