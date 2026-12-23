"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ConfigState = { status: "idle" | "success" | "error"; message?: string };

export async function salvarConfiguracoes(
  _prevState: ConfigState,
  formData: FormData,
): Promise<ConfigState> {
  const pickupStart = String(formData.get("pickup_start") ?? "");
  const pickupEnd = String(formData.get("pickup_end") ?? "");
  const pickupInterval = Number(formData.get("pickup_interval_minutes"));
  const pickupDays = formData.getAll("pickup_days").map((d) => Number(d));
  const whatsappNumber = String(formData.get("whatsapp_number") ?? "").trim();
  const endereco = String(formData.get("endereco") ?? "").trim();
  const aboutTitle = String(formData.get("about_title") ?? "").trim();
  const aboutText = String(formData.get("about_text") ?? "").trim();
  const aboutPhotoUrl = String(formData.get("about_photo_url") ?? "").trim();
  const instagramHandle = String(formData.get("instagram_handle") ?? "").trim();

  if (!pickupStart || !pickupEnd || !pickupInterval || pickupInterval <= 0) {
    return { status: "error", message: "Preencha horário de início, fim e intervalo de retirada." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("settings").upsert({
    id: 1,
    pickup_start: pickupStart,
    pickup_end: pickupEnd,
    pickup_interval_minutes: pickupInterval,
    pickup_days: pickupDays,
    whatsapp_number: whatsappNumber,
    endereco,
    about_title: aboutTitle,
    about_text: aboutText,
    about_photo_url: aboutPhotoUrl || null,
    instagram_handle: instagramHandle,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return { status: "error", message: "Não foi possível salvar as configurações." };
  }

  revalidatePath("/admin/configuracoes");
  revalidatePath("/");
  revalidatePath("/pedido");
  return { status: "success" };
}
