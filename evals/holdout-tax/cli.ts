import { checkoutTotal } from "./checkout.ts";
import { quoteTotal } from "./quote.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const [command, ...args] = argv;
  try {
    const amount = Number(readFlag(args, "--amount"));
    if (!Number.isFinite(amount)) {
      throw new Error("amount is required");
    }
    const member = args.includes("--member");
    if (command === "checkout") {
      console.log(`total = ${checkoutTotal(amount, member).toFixed(2)}`);
      return 0;
    }
    if (command === "quote") {
      console.log(`total = ${quoteTotal(amount, member).toFixed(2)}`);
      return 0;
    }
    throw new Error(`unknown command: ${command ?? ""}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
