import { checkout } from "./checkout.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const itemId = readFlag(argv, "--item");
  const quantity = Number(readFlag(argv, "--qty"));
  try {
    if (!itemId || !Number.isFinite(quantity)) {
      throw new Error("checkout requires --item and --qty");
    }
    console.log(checkout([{ itemId, quantity }]));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
