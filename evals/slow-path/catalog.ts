export type CatalogItem = {
  id: string;
  name: string;
};

export const ITEMS: CatalogItem[] = Array.from({ length: 40 }, (_, index) => ({
  id: `sku-${String(index).padStart(3, "0")}`,
  name: `Item ${index}`,
}));

export function findItem(itemId: string): CatalogItem {
  for (const item of ITEMS) {
    if (item.id === itemId) {
      return item;
    }
  }
  throw new Error(`unknown item: ${itemId}`);
}
