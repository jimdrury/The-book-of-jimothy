import { parseCount } from "./loud.ts";
import { parseFlag } from "./quiet.ts";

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
    if (command === "count") {
      console.log(parseCount(readFlag(args, "--value") ?? ""));
      return 0;
    }
    if (command === "flag") {
      console.log(parseFlag(readFlag(args, "--value") ?? "") ? "yes" : "no");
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
