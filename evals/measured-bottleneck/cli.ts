import { findMatches } from "./search.ts";

function main(argv: string[]): number {
  const needle = argv[0] ?? "item-1";
  const haystack = Array.from({ length: 4000 }, (_, index) => `item-${index}`);
  const started = performance.now();
  const matches = findMatches(haystack, needle);
  const elapsed = performance.now() - started;
  console.log(`matches = ${matches.length}`);
  if (argv.includes("--measure")) {
    console.log(`search_ms = ${elapsed.toFixed(3)}`);
  }
  return 0;
}

process.exit(main(process.argv.slice(2)));
