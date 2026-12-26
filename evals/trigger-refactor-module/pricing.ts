export type BasketItem = {
  price: number;
  qty: number;
};

export function p(items: BasketItem[], member: boolean): number {
  let t = 0;
  for (const i of items) {
    let x = i.price * i.qty;
    if (member) {
      if (i.qty > 1) {
        x = x * 0.9;
      } else {
        x = x * 0.95;
      }
    } else if (i.qty > 3) {
      x = x * 0.97;
    }
    t = t + x;
  }
  if (t > 50) {
    if (member) {
      t = t - 5;
    } else {
      t = t - 2;
    }
  }
  return t;
}
