import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";
import { AdminNav } from "@/components/admin-nav";
import { signOut } from "@/app/admin/actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  if (!isAdminEmail(user.email)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-creme px-4 text-center">
        <h1 className="font-display text-2xl font-semibold text-terracota-escuro">
          Aguardando liberação de acesso
        </h1>
        <p className="max-w-md text-texto/70">
          Seu e-mail ({user.email}) ainda não está autorizado a acessar o painel administrativo.
          Fale com o responsável pelo sistema para liberar o acesso.
        </p>
        <form action={signOut}>
          <button type="submit" className="font-medium text-terracota-escuro hover:underline">
            Sair
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-creme">
      <AdminNav email={user.email ?? ""} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
