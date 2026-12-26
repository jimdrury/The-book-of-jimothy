export function charge(amount: number): string {
  // Provider rounds half-even, so 1.005 has to be nudged before send or invoices drift a penny.
  const nudged = Math.round((amount + 0.0000001) * 100) / 100;
  return `charged = ${nudged.toFixed(2)}`;
}
