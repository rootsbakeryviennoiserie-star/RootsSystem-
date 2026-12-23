import Link from "next/link";
import { Anton } from "next/font/google";
import { getProdutosDisponiveis, getSettings } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { whatsappLink } from "@/lib/format";

const anton = Anton({ subsets: ["latin"], weight: "400" });

export default async function HomePage() {
  const [produtos, settings] = await Promise.all([getProdutosDisponiveis(), getSettings()]);
  const wa = whatsappLink(settings.whatsapp_number, "Olá! Vim pelo site da Roots Bakery.");

  return (
    <div>
      {/* Hero */}
      <section className="bg-terracota-escuro text-creme">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <p className="font-display text-sm italic text-dourado sm:text-base">
              Viennoiserie artesanal, toda semana
            </p>
            <h1
              className={`${anton.className} text-6xl uppercase leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl`}
            >
              Roots
              <br />
              Bakery
            </h1>
            <p className="max-w-md text-creme/80">
              Pães e doces artesanais estilo viennoiserie, feitos toda semana com carinho.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
              <Link
                href="/pedido"
                className="rounded-full bg-dourado px-6 py-3 font-medium text-texto shadow transition hover:bg-dourado/80"
              >
                Fazer pedido
              </Link>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-creme/50 px-6 py-3 font-medium text-creme transition hover:bg-creme/10"
                >
                  Chamar no WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-creme/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- imagem estática em public/ */}
            <img
              src="/hero-folhados.jpg"
              alt="Seleção de folhados artesanais da Roots Bakery"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Cardápio */}
      <section className="bg-creme">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <h2
            className={`${anton.className} mb-8 text-center text-3xl uppercase tracking-tight text-terracota-escuro sm:text-4xl`}
          >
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
        </div>
      </section>

      {/* Sobre */}
      <section className="bg-terracota-escuro text-creme">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row">
          <div className="relative aspect-square w-full max-w-sm shrink-0 overflow-hidden rounded-3xl bg-creme/10 lg:w-72">
            {settings.about_photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element -- URL arbitrária definida em Configurações
              <img
                src={settings.about_photo_url}
                alt={settings.about_title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-center text-sm italic text-creme/40">
                [Foto da padaria — em breve]
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 text-center lg:text-left">
            <h2 className={`${anton.className} text-3xl uppercase tracking-tight sm:text-4xl`}>
              {settings.about_title || "Sobre a Roots Bakery"}
            </h2>
            <p className="text-creme/80">
              {settings.about_text || "[Texto sobre a Roots Bakery — em breve]"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
