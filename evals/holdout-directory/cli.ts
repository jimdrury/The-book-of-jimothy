import { findPerson } from "./people.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const personId = readFlag(argv, "--id");
  try {
    if (!personId) {
      throw new Error("lookup requires --id");
    }
    console.log(findPerson(personId).name);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
