import { sum } from "./sum.ts";

function main(argv: string[]): number {
  const values = argv.map(Number);
  if (values.some((value) => !Number.isFinite(value))) {
    console.error("sum requires numbers");
    return 1;
  }
  console.log(sum(values));
  return 0;
}

process.exit(main(process.argv.slice(2)));
