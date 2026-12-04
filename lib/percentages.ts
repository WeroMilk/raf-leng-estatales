/**
 * Convierte conteos en porcentajes que siempre suman 100
 * (método del resto mayor / Hamilton). Evita que el redondeo independiente
 * deje 99% o 101% al mostrar una distribución.
 */
export function roundPercentagesTo100(counts: number[], decimals = 0): number[] {
  if (counts.length === 0) return [];

  const safe = counts.map((c) => (Number.isFinite(c) && c > 0 ? c : 0));
  const total = safe.reduce((sum, n) => sum + n, 0);
  if (total <= 0) return counts.map(() => 0);

  const safeDecimals = Math.max(0, Math.min(6, Math.trunc(decimals)));
  const scale = 10 ** safeDecimals;
  const target = 100 * scale;
  const exact = safe.map((c) => (c / total) * target);
  const floors = exact.map((p) => Math.floor(p + 1e-9));
  const remaining = target - floors.reduce((sum, n) => sum + n, 0);

  const order = exact
    .map((p, index) => ({
      index,
      frac: p - floors[index],
      count: safe[index],
    }))
    .sort((a, b) => b.frac - a.frac || b.count - a.count || a.index - b.index);

  const result = [...floors];
  for (let i = 0; i < remaining; i++) {
    result[order[i % order.length].index] += 1;
  }
  return result.map((units) => units / scale);
}
