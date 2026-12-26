export function formatReceipt(name: string, total: number): string {
  const label = name.trim() || "guest";
  return `Receipt for ${label}: ${total.toFixed(2)}`;
}
