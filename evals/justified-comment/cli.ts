import { charge } from "./pay.ts";

function main(argv: string[]): number {
  const amount = Number(argv[0]);
  if (!Number.isFinite(amount)) {
    console.error("charge requires an amount");
    return 1;
  }
  console.log(charge(amount));
  return 0;
}

process.exit(main(process.argv.slice(2)));
