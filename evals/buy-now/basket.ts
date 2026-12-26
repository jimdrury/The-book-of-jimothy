import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { getItem } from "./catalog.ts";

export type BasketLine = {
  itemId: string;
  quantity: number;
  price: number;
};

const BASKET_FILE = ".basket.json";

function loadBasket(): BasketLine[] {
  if (!existsSync(BASKET_FILE)) {
    return [];
  }
  return JSON.parse(readFileSync(BASKET_FILE, "utf8")) as BasketLine[];
}

function saveBasket(lines: BasketLine[]): void {
  writeFileSync(BASKET_FILE, JSON.stringify(lines, null, 2));
}

export function addItem(itemId: string, quantity: number): BasketLine[] {
  const item = getItem(itemId);
  if (quantity < 1) {
    throw new Error("quantity must be at least 1");
  }
  if (quantity > item.stock) {
    throw new Error(`${itemId} is out of stock`);
  }
  const basket = loadBasket();
  basket.push({ itemId, quantity, price: item.price });
  saveBasket(basket);
  return listItems();
}

export function listItems(): BasketLine[] {
  return loadBasket().map((line) => ({ ...line }));
}

export function clearBasket(): void {
  saveBasket([]);
}
