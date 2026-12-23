import { createClient } from "@/lib/supabase/server";
import type { Produto, Settings } from "@/types/database";

const DEFAULT_SETTINGS: Settings = {
  id: 1,
  pickup_start: "09:00:00",
  pickup_end: "18:00:00",
  pickup_interval_minutes: 30,
  pickup_days: [0, 1, 2, 3, 4, 5, 6],
  whatsapp_number: "",
  endereco: "",
  about_title: "Sobre a Roots Bakery",
  about_text: "",
  about_photo_url: null,
  instagram_handle: "",
  updated_at: new Date().toISOString(),
};

export async function getSettings(): Promise<Settings> {
  const supabase = await createClient();
  const { data } = await supabase.from("settings").select("*").eq("id", 1).maybeSingle();
  return data ?? DEFAULT_SETTINGS;
}

export async function getProdutosDisponiveis(): Promise<Produto[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("produtos")
    .select("*")
    .eq("disponivel", true)
    .order("nome", { ascending: true });
  return data ?? [];
}
