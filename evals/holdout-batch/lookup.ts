export function countKnown(catalog: string[], requested: string[]): number {
  let found = 0;
  for (const id of requested) {
    for (const entry of catalog) {
      if (entry === id) {
        found += 1;
        break;
      }
    }
  }
  return found;
}
