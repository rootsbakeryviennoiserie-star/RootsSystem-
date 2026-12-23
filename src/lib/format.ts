export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/** Formata progressivamente um número de celular/telefone BR enquanto o usuário digita: (11) 91234-5678. */
export function formatPhoneInput(raw: string): string {
  const digits = onlyDigits(raw).slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `(${ddd}) ${rest}`;

  const prefixLen = digits.length > 10 ? 5 : 4;
  const prefix = rest.slice(0, prefixLen);
  const sufixo = rest.slice(prefixLen);
  return `(${ddd}) ${prefix}-${sufixo}`;
}

export function whatsappLink(rawNumber: string, message?: string): string | null {
  const digits = onlyDigits(rawNumber);
  if (!digits) return null;
  const withCountryCode = digits.startsWith("55") ? digits : `55${digits}`;
  const base = `https://wa.me/${withCountryCode}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatDateBR(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

/** Gera horários (HH:MM) entre start e end (formato "HH:MM:SS" ou "HH:MM") a cada intervalMinutes. */
export function buildTimeSlots(
  start: string,
  end: string,
  intervalMinutes: number,
): string[] {
  const toMinutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  const startMin = toMinutes(start);
  const endMin = toMinutes(end);
  const step = intervalMinutes > 0 ? intervalMinutes : 30;

  const slots: string[] = [];
  for (let m = startMin; m <= endMin; m += step) {
    const h = Math.floor(m / 60)
      .toString()
      .padStart(2, "0");
    const min = (m % 60).toString().padStart(2, "0");
    slots.push(`${h}:${min}`);
  }
  return slots;
}

export function todayISODate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function nextDaysISO(count: number): { iso: string; label: string }[] {
  const days: { iso: string; label: string }[] = [];
  const diasSemana = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = `${formatDateBR(iso)} (${diasSemana[d.getDay()]})`;
    days.push({ iso, label });
  }
  return days;
}

/** Próximas datas de retirada, restritas aos dias da semana que o admin habilitou (0=dom..6=sáb). */
export function nextPickupDaysISO(
  allowedWeekdays: number[],
  maxResults = 6,
  lookaheadDays = 60,
): { iso: string; label: string }[] {
  const diasSemana = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const days: { iso: string; label: string }[] = [];
  for (let i = 0; i < lookaheadDays && days.length < maxResults; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    if (allowedWeekdays.length > 0 && !allowedWeekdays.includes(d.getDay())) continue;
    const iso = d.toISOString().slice(0, 10);
    const label = `${formatDateBR(iso)} (${diasSemana[d.getDay()]})`;
    days.push({ iso, label });
  }
  return days;
}
