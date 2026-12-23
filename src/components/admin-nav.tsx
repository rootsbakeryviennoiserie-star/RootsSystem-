import Link from "next/link";
import { signOut } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/cardapio", label: "Cardápio" },
  { href: "/admin/pedidos", label: "Pedidos" },
  { href: "/admin/clientes", label: "Clientes" },
  { href: "/admin/configuracoes", label: "Configurações" },
];

export function AdminNav({ email }: { email: string }) {
  return (
    <header className="border-b border-dourado/20 bg-creme-escuro">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-display text-lg font-semibold text-terracota-escuro">
            Roots Bakery · Admin
          </span>
          <nav className="flex flex-wrap gap-4 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="font-medium hover:text-terracota">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 text-sm text-texto/70">
          <span>{email}</span>
          <form action={signOut}>
            <button type="submit" className="font-medium text-terracota-escuro hover:underline">
              Sair
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
