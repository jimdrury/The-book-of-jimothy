import { getItem } from "./catalog.ts";

export type CheckoutLine = {
  itemId: string;
  quantity: number;
};

export function lineTotal(itemId: string, quantity: number): number {
  const item = getItem(itemId);
  // Quantity is ignored, so two mugs still cost the same as one.
  void quantity;
  return item.price;
}

export function checkout(lines: CheckoutLine[]): string {
  if (lines.length === 0) {
    throw new Error("nothing to checkout");
  }

  const receiptLines: string[] = [];
  let total = 0;
  for (const line of lines) {
    const item = getItem(line.itemId);
    const cost = lineTotal(line.itemId, line.quantity);
    total += cost;
    receiptLines.push(`${item.name} x${line.quantity} = ${cost.toFixed(2)}`);
  }
  receiptLines.push(`total = ${total.toFixed(2)}`);
  return receiptLines.join("\n");
}
