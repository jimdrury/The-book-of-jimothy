import { formatInvoice } from "./invoice.ts";
import { formatReceipt } from "./receipt.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const [command, ...args] = argv;
  const name = readFlag(args, "--name") ?? "";
  const total = Number(readFlag(args, "--total") ?? "0");
  if (command === "receipt") {
    console.log(formatReceipt(name, total));
    return 0;
  }
  if (command === "invoice") {
    console.log(formatInvoice(name, total));
    return 0;
  }
  console.error(`unknown command: ${command ?? ""}`);
  return 1;
}

process.exit(main(process.argv.slice(2)));
