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
