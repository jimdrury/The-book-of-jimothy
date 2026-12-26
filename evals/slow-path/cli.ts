import { findItem } from "./catalog.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const itemId = readFlag(argv, "--item");
  const started = performance.now();
  try {
    if (!itemId) {
      throw new Error("lookup requires --item");
    }
    const item = findItem(itemId);
    console.log(item.name);
    if (argv.includes("--measure")) {
      console.log(`lookup_ms = ${(performance.now() - started).toFixed(3)}`);
    }
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
