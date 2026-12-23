"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Produto } from "@/types/database";
import { salvarProduto } from "./actions";

export function ProdutoForm({
  produto,
  onDone,
}: {
  produto?: Produto;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [fotoUrl, setFotoUrl] = useState(produto?.foto_url ?? "");
  const [uploading, setUploading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const supabase = createClient();
      const path = `${crypto.randomUUID()}-${file.name}`;
      const { error: uploadError } = await supabase.storage.from("produtos").upload(path, file, {
        upsert: false,
      });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("produtos").getPublicUrl(path);
      setFotoUrl(data.publicUrl);
    } catch {
      setError("Não foi possível enviar a foto. Tente novamente ou cole uma URL.");
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    formData.set("foto_url", fotoUrl);

    startTransition(async () => {
      const result = await salvarProduto({ status: "idle" }, formData);
      if (result.status === "error") {
        setError(result.message ?? "Erro ao salvar.");
        return;
      }
      router.refresh();
      if (!produto) {
        formRef.current?.reset();
        setFotoUrl("");
      }
      onDone?.();
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3">
      {produto && <input type="hidden" name="id" value={produto.id} />}

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Nome</label>
        <input
          name="nome"
          defaultValue={produto?.nome}
          required
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Descrição</label>
        <textarea
          name="descricao"
          defaultValue={produto?.descricao ?? ""}
          rows={2}
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Preço (R$)</label>
        <input
          name="preco"
          type="number"
          step="0.01"
          min="0"
          defaultValue={produto?.preco}
          required
          className="rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 outline-none focus:border-terracota"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Foto</label>
        <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
        <input
          type="url"
          placeholder="ou cole a URL da foto aqui"
          value={fotoUrl}
          onChange={(e) => setFotoUrl(e.target.value)}
          className="mt-1 rounded-lg border border-dourado/30 bg-white/80 px-3 py-2 text-sm outline-none focus:border-terracota"
        />
        {uploading && <p className="text-xs text-texto/60">Enviando foto...</p>}
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="disponivel" defaultChecked={produto?.disponivel ?? true} />
        Disponível no cardápio
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isPending || uploading}
          className="rounded-full bg-terracota px-5 py-2 text-sm font-medium text-creme transition hover:bg-terracota-escuro disabled:opacity-60"
        >
          {isPending ? "Salvando..." : produto ? "Salvar alterações" : "Adicionar produto"}
        </button>
        {produto && onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-full border border-dourado/40 px-5 py-2 text-sm font-medium hover:bg-creme-escuro"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
