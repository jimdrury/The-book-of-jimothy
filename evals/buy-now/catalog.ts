export type Item = {
  name: string;
  price: number;
  stock: number;
};

const ITEMS: Record<string, Item> = {
  mug: { name: "Mug", price: 12, stock: 4 },
  tee: { name: "Tee", price: 20, stock: 2 },
};

export function getItem(itemId: string): Item {
  const item = ITEMS[itemId];
  if (!item) {
    throw new Error(`unknown item: ${itemId}`);
  }
  return item;
}
