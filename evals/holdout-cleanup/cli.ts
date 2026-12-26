function readFlag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  return args[index + 1];
}

function main(argv: string[]): number {
  const sku = readFlag(argv, "--sku");
  if (!sku) {
    console.error("sku is required");
    return 1;
  }
  console.log(`sku = ${sku}`);
  return 0;
}

process.exit(main(process.argv.slice(2)));
