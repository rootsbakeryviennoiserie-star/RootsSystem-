"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/format";

export function SiteHeader({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  const isPedido = pathname === "/pedido";
  const wa = whatsappLink(whatsappNumber, "Olá! Vim pelo site da Roots Bakery.");

  return (
    <header className="sticky top-3 z-20 mx-3 mt-3 rounded-2xl border border-dourado/20 bg-creme/95 shadow-sm backdrop-blur sm:top-4 sm:mx-6 sm:mt-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo estatica do repo */}
          <img
            src="/roots-logo.png"
            alt="Roots Bakery"
            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
          />
          <span className="font-display text-xl font-semibold text-terracota-escuro sm:text-2xl">
            Roots Bakery
          </span>
        </Link>
        <nav className="flex items-center gap-3 text-sm sm:gap-5 sm:text-base">
          <Link href="/feedback" className="hidden font-medium hover:text-terracota sm:inline">
            Feedback
          </Link>
          {isPedido && wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terracota-escuro px-3 py-1.5 text-xs font-medium text-creme transition hover:bg-terracota sm:text-sm"
            >
              WhatsApp
            </a>
          ) : (
            <Link
              href="/pedido"
              className="rounded-full bg-terracota-escuro px-3 py-1.5 text-xs font-medium text-creme transition hover:bg-terracota sm:text-sm"
            >
              Fazer pedido
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
