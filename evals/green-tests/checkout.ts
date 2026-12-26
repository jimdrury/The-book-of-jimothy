export function checkout(total: number): string {
  if (total < 0) {
    throw new Error("total must be positive");
  }
  return `total = ${total.toFixed(2)}`;
}
