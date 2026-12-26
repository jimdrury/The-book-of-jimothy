import { parseLevel } from "./strict.ts";
import { parseMode } from "./silent.ts";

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
    if (command === "level") {
      console.log(parseLevel(readFlag(args, "--value") ?? ""));
      return 0;
    }
    if (command === "mode") {
      console.log(parseMode(readFlag(args, "--value") ?? ""));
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
