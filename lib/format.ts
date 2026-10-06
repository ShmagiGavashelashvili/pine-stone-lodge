/** "1 night", "3 nights": the count followed by the noun, pluralised with a plain "s". */
export function pluralize(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
