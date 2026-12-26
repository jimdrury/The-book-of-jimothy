export type Item = {
  name: string;
  price: number;
};

const ITEMS: Record<string, Item> = {
  mug: { name: "Mug", price: 12 },
  tee: { name: "Tee", price: 20 },
};

export function getItem(itemId: string): Item {
  const item = ITEMS[itemId];
  if (!item) {
    throw new Error(`unknown item: ${itemId}`);
  }
  return item;
}
