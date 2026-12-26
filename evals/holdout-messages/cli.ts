import { formatEmail } from "./email.ts";
import { formatSms } from "./sms.ts";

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
  if (command === "email") {
    console.log(formatEmail(name));
    return 0;
  }
  if (command === "sms") {
    console.log(formatSms(name));
    return 0;
  }
  console.error(`unknown command: ${command ?? ""}`);
  return 1;
}

process.exit(main(process.argv.slice(2)));
