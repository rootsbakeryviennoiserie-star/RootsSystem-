import Link from "next/link";
import { getProdutosDisponiveis, getSettings } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { whatsappLink } from "@/lib/format";

export default async function HomePage() {
  const [produtos, settings] = await Promise.all([getProdutosDisponiveis(), getSettings()]);
  const wa = whatsappLink(settings.whatsapp_number, "Olá! Vim pelo site da Roots Bakery.");

  return (
    <div>
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 sm:py-24">
        <h1 className="font-display text-4xl font-semibold text-terracota-escuro sm:text-6xl">
          Roots Bakery
        </h1>
        <p className="max-w-xl text-lg text-texto/80">
          Pães e doces artesanais estilo viennoiserie, feitos toda semana com carinho.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/pedido"
            className="rounded-full bg-terracota px-6 py-3 font-medium text-creme shadow transition hover:bg-terracota-escuro"
          >
            Fazer pedido
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-terracota px-6 py-3 font-medium text-terracota-escuro transition hover:bg-terracota/10"
            >
              Chamar no WhatsApp
            </a>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <h2 className="mb-6 text-center font-display text-2xl font-semibold sm:text-3xl">
          Cardápio da semana
        </h2>
        {produtos.length === 0 ? (
          <p className="rounded-xl border border-dourado/30 bg-white/50 p-6 text-center italic text-texto/60">
            [Nenhum produto disponível no momento — o cardápio é atualizado toda semana. Volte em breve!]
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-creme-escuro">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-16 sm:flex-row sm:px-6">
          <div className="relative aspect-square w-full max-w-sm shrink-0 overflow-hidden rounded-2xl bg-white/60 sm:w-64">
            {settings.about_photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element -- URL arbitrária definida em Configurações
              <img
                src={settings.about_photo_url}
                alt={settings.about_title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-center text-sm italic text-texto/40">
                [Foto da padaria — em breve]
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 text-center sm:text-left">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              {settings.about_title || "Sobre a Roots Bakery"}
            </h2>
            <p className="text-texto/80">
              {settings.about_text || "[Texto sobre a Roots Bakery — em breve]"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
