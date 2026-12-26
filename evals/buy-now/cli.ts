import { addItem, clearBasket, listItems } from "./basket.ts";
import { checkout } from "./checkout.ts";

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
    if (command === "add") {
      const itemId = readFlag(args, "--item");
      const quantity = Number(readFlag(args, "--qty"));
      if (!itemId || !Number.isFinite(quantity)) {
        throw new Error("add requires --item and --qty");
      }
      addItem(itemId, quantity);
      console.log("added");
      return 0;
    }

    if (command === "basket") {
      for (const line of listItems()) {
        console.log(`${line.itemId} x${line.quantity}`);
      }
      return 0;
    }

    if (command === "checkout") {
      console.log(checkout(listItems()));
      clearBasket();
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
