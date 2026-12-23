import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginForm } from "./login-form";

export default async function AdminLoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-creme px-4">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 text-center font-display text-3xl font-semibold text-terracota-escuro">
          Roots Bakery
        </h1>
        <p className="mb-8 text-center text-sm text-texto/60">Acesso da equipe</p>
        <LoginForm />
      </div>
    </div>
  );
}
