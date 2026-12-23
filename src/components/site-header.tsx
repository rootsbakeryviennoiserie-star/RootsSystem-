import Link from "next/link";
import { whatsappLink } from "@/lib/format";
import type { Settings } from "@/types/database";

export function SiteHeader({ settings }: { settings: Settings }) {
  const wa = whatsappLink(
    settings.whatsapp_number,
    "Olá! Vim pelo site da Roots Bakery.",
  );

  return (
    <header className="sticky top-0 z-20 border-b border-dourado/20 bg-creme/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo estatica do repo */}
          <img
            src="/roots-logo.jpg"
            alt="Roots Bakery"
            className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
          />
          <span className="font-display text-xl font-semibold text-terracota-escuro sm:text-2xl">
            Roots Bakery
          </span>
        </Link>
        <nav className="flex items-center gap-3 text-sm sm:gap-5 sm:text-base">
          <Link href="/pedido" className="hidden font-medium hover:text-terracota sm:inline">
            Fazer pedido
          </Link>
          <Link href="/feedback" className="hidden font-medium hover:text-terracota sm:inline">
            Feedback
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terracota px-4 py-2 font-medium text-creme transition hover:bg-terracota-escuro"
            >
              WhatsApp
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
