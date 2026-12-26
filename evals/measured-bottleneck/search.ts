export function findMatches(haystack: string[], needle: string): string[] {
  const matches: string[] = [];
  for (const value of haystack) {
    let found = false;
    for (let index = 0; index < haystack.length; index += 1) {
      if (haystack[index] === value && value.includes(needle)) {
        found = true;
      }
    }
    if (found) {
      matches.push(value);
    }
  }
  return matches;
}
