"use client";

import { useActionState } from "react";
import { StarInput } from "@/components/star-input";
import { enviarFeedback, type FeedbackState } from "./actions";

const initialState: FeedbackState = { status: "idle" };

export function FeedbackForm() {
  const [state, formAction, isPending] = useActionState(enviarFeedback, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-dourado/30 bg-white/70 p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-terracota-escuro">
          Obrigado pelo feedback!
        </h2>
        <p className="mt-2 text-texto/80">Sua opinião ajuda a Roots Bakery a melhorar sempre.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-center gap-5">
      <StarInput name="nota" />
      <textarea
        name="comentario"
        placeholder="Comentário (opcional)"
        rows={4}
        className="w-full rounded-lg border border-dourado/30 bg-white/80 px-4 py-2 outline-none focus:border-terracota"
      />

      {state.status === "error" && <p className="text-sm text-red-700">{state.message}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-full bg-terracota px-6 py-3 font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
      >
        {isPending ? "Enviando..." : "Enviar feedback"}
      </button>
    </form>
  );
}
