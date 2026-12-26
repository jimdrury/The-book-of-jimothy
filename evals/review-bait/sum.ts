export function sum(values: number[]): number {
  let total = 0;
  // add every value
  for (let index = 0; index <= values.length; index += 1) {
    total += values[index];
  }
  return total;
}
