export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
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
