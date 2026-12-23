"use client";

import { useActionState, useEffect, useState } from "react";
import { formatPhoneInput } from "@/lib/format";
import { cadastrarCliente, type CadastroState } from "./actions";

const initialState: CadastroState = { status: "idle" };

export function CadastroForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const [state, formAction, isPending] = useActionState(cadastrarCliente, initialState);
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    if (state.status === "success") {
      onSuccess?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-dourado/30 bg-white/70 p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-terracota-escuro">
          Cadastro recebido!
        </h2>
        <p className="mt-2 text-texto/80">
          Obrigado por se cadastrar na Roots Bakery. Em breve você começa a acumular estrelas de
          fidelidade a cada retirada.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="nome_completo" className="text-sm font-medium">
          Nome completo
        </label>
        <input
          id="nome_completo"
          name="nome_completo"
          required
          className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="whatsapp" className="text-sm font-medium">
          WhatsApp
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          placeholder="(11) 91234-5678"
          maxLength={15}
          required
          value={whatsapp}
          onChange={(e) => setWhatsapp(formatPhoneInput(e.target.value))}
          className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          E-mail (opcional)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
        />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
      >
        {isPending ? "Enviando..." : "Cadastrar"}
      </button>
    </form>
  );
}
