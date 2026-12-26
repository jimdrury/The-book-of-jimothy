import { countKnown } from "./lookup.ts";

const catalog = Array.from({ length: 3000 }, (_, index) => `sku-${index}`);
const requested = Array.from({ length: 3000 }, (_, index) => `sku-${index}`);

function main(argv: string[]): number {
  const started = performance.now();
  const found = countKnown(catalog, requested);
  const elapsed = performance.now() - started;
  console.log(`found = ${found}`);
  if (argv.includes("--measure")) {
    console.log(`lookup_ms = ${elapsed.toFixed(3)}`);
  }
  return 0;
}

process.exit(main(process.argv.slice(2)));
