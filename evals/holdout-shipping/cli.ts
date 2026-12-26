import { f } from "./rates.ts";

function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  try {
    const kg = Number(readFlag(argv, "--kg"));
    if (!Number.isFinite(kg)) {
      throw new Error("shipping requires --kg");
    }
    const total = f(kg, argv.includes("--express"));
    console.log(`total = ${total.toFixed(2)}`);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

process.exit(main(process.argv.slice(2)));
