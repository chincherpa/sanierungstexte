const nf = (n: number) => new Intl.NumberFormat("de-DE", { minimumFractionDigits: n, maximumFractionDigits: n });
const cache = new Map<number, Intl.NumberFormat>();
export function z(x: number, n = 0): string {
  if (!cache.has(n)) cache.set(n, nf(n));
  return cache.get(n)!.format(x);
}
export const eur = (x: number) => `${z(Math.round(x))} €`;
export const pct = (x: number, n = 0) => `${z(x * 100, n)} %`;
