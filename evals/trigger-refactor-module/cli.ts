import { p, type BasketItem } from "./pricing.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  try {
    const rawItems = readFlag(argv, "--items");
    if (!rawItems) {
      throw new Error("pricing requires --items");
    }
    const items = JSON.parse(rawItems) as BasketItem[];
    const total = p(items, argv.includes("--member"));
    console.log(`total = ${total.toFixed(2)}`);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
