import { CadastroForm } from "./cadastro-form";

export default function CadastroPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <h1 className="mb-2 text-center font-display text-3xl font-semibold text-terracota-escuro">
        Cadastre-se
      </h1>
      <p className="mb-8 text-center text-texto/70">
        Cadastre-se para acumular estrelas de fidelidade a cada retirada de pedido.
      </p>
      <CadastroForm />
    </div>
  );
}
