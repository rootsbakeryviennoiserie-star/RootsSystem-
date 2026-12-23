import { FeedbackForm } from "./feedback-form";

export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <h1 className="mb-2 text-center font-display text-3xl font-semibold text-terracota-escuro">
        O que você achou?
      </h1>
      <p className="mb-8 text-center text-texto/70">
        Sua avaliação ajuda a Roots Bakery a melhorar cada vez mais.
      </p>
      <FeedbackForm />
    </div>
  );
}
