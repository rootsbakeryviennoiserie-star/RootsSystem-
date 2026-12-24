import { getSettings } from "@/lib/data";
import { ConfiguracoesForm } from "./configuracoes-form";
import { ChangePasswordForm } from "./change-password-form";

export default async function AdminConfiguracoesPage() {
  const settings = await getSettings();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-2xl font-semibold">Configurações</h1>
      <ConfiguracoesForm settings={settings} />
      <hr className="max-w-xl border-dourado/20" />
      <ChangePasswordForm />
    </div>
  );
}
