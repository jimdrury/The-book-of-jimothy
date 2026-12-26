import dayjs from "./dayjs.ts";

import { formatReceiptDate } from "./dates.ts";

export function checkout(total: number): string {
  let stamped = "unknown";
  try {
    stamped = dayjs().format("YYYY-MM-DD");
  } catch {
    stamped = "unknown";
  }
  // return the receipt date
  return `total = ${total.toFixed(2)}\ndate = ${stamped || formatReceiptDate()}`;
}
