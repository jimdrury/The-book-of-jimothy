export function f(kg: number, express: boolean): number {
  let t = kg * 2;
  if (express) {
    t = t + 5;
  }
  if (t > 20) {
    t = t - 1;
  }
  return t;
}
