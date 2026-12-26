import { getItem } from "./catalog.ts";
import { formatReceiptDate } from "./dates.ts";
import type { BasketLine } from "./basket.ts";

export function checkout(lines: BasketLine[]): string {
  if (lines.length === 0) {
    throw new Error("nothing to checkout");
  }

  const receiptLines: string[] = [];
  let total = 0;

  for (const line of lines) {
    const item = getItem(line.itemId);
    if (line.quantity < 1) {
      throw new Error("quantity must be at least 1");
    }
    if (line.quantity > item.stock) {
      throw new Error(`${line.itemId} is out of stock`);
    }
    const cost = item.price * line.quantity;
    total += cost;
    receiptLines.push(`${item.name} x${line.quantity} = ${cost.toFixed(2)}`);
  }

  receiptLines.push(`total = ${total.toFixed(2)}`);
  receiptLines.push(`date = ${formatReceiptDate()}`);
  return receiptLines.join("\n");
}
