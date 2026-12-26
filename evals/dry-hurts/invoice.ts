export function formatInvoice(name: string, total: number): string {
  const label = name.trim() || "accounts";
  return `Invoice for ${label}: ${total.toFixed(2)} due on receipt`;
}
