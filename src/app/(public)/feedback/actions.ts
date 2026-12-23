"use server";

import { createClient } from "@/lib/supabase/server";

export type FeedbackState = { status: "idle" | "success" | "error"; message?: string };

export async function enviarFeedback(
  _prevState: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const nota = Number(formData.get("nota") ?? 0);
  const comentario = String(formData.get("comentario") ?? "").trim();

  if (!nota || nota < 1 || nota > 5) {
    return { status: "error", message: "Selecione de 1 a 5 estrelas." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("feedbacks").insert({
    nota,
    comentario: comentario || null,
  });

  if (error) {
    return { status: "error", message: "Não foi possível enviar seu feedback. Tente novamente." };
  }

  return { status: "success" };
}
