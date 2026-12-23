import Link from "next/link";
import type { Settings } from "@/types/database";

export function SiteFooter({ settings }: { settings: Settings }) {
  const instagramUrl = settings.instagram_handle
    ? `https://instagram.com/${settings.instagram_handle.replace(/^@/, "")}`
    : null;
  const mapsUrl = settings.endereco
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.endereco)}`
    : null;

  return (
    <footer className="mt-auto border-t border-dourado/20 bg-creme-escuro">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-texto/80 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-lg text-terracota-escuro">Roots Bakery</p>
          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full border border-dourado/30 px-4 py-1.5 text-xs font-medium text-terracota-escuro transition hover:bg-creme"
            >
              Localização
            </a>
          )}
        </div>
        {settings.endereco ? (
          <p>{settings.endereco}</p>
        ) : (
          <p className="italic text-texto/50">[Endereço — em breve]</p>
        )}
        <div className="flex flex-wrap gap-4">
          {instagramUrl && (
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-terracota">
              @{settings.instagram_handle.replace(/^@/, "")}
            </a>
          )}
          <Link href="/cadastro" className="hover:text-terracota">
            Cadastre-se
          </Link>
          <Link href="/feedback" className="hover:text-terracota">
            Deixar feedback
          </Link>
          <Link href="/admin/login" className="hover:text-terracota">
            Acesso da equipe
          </Link>
        </div>
      </div>
    </footer>
  );
}
