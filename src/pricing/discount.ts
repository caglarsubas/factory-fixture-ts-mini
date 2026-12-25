/** The total after a percentage discount, rounded to the nearest cent. */
export function applyDiscount(totalCents: number, percent: number): number {
  const p = Math.min(Math.max(percent, 0), 100);
  return Math.round((totalCents * (100 - p)) / 100);
}

/** The total after a fixed discount in cents; a negative discount counts as zero and the result is never below zero. */
export function applyFlatDiscount(totalCents: number, offCents: number): number {
  return Math.max(totalCents - Math.max(offCents, 0), 0);
}
