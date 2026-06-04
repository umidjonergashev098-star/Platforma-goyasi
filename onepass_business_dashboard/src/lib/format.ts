/** Raqamlarni guruhlab formatlaydi: 152000 -> "152 000" */
export function groupNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** So'mda: 152000 -> "152 000 so'm" */
export function sum(value: number): string {
  return `${groupNumber(value)} so'm`;
}


/** ISO sana bo'lsa "dd.mm.yyyy" ga aylantiradi; aks holda matnni qaytaradi (mock). */
export function displayDate(s: string): string {
  if (!s || !s.includes("T")) return s;
  const d = new Date(s);
  return `${d.getDate().toString().padStart(2, "0")}.${(d.getMonth() + 1)
    .toString()
    .padStart(2, "0")}.${d.getFullYear()}`;
}

/** ISO sana bo'lsa "HH:MM" ga aylantiradi; aks holda matnni qaytaradi. */
export function displayTime(s: string): string {
  if (!s || !s.includes("T")) return s;
  const d = new Date(s);
  return `${d.getHours().toString().padStart(2, "0")}:${d
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
}
