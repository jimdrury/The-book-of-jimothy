import { formatName } from "./format-name.ts";

const WELCOME = "Welcome";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const first = readFlag(argv, "--first") ?? "";
  const last = readFlag(argv, "--last") ?? "";
  const name = formatName(first, last);
  if (!name) {
    console.error("name is required");
    return 1;
  }
  console.log(`${WELCOME}, ${name}`);
  return 0;
}

process.exit(main(process.argv.slice(2)));
