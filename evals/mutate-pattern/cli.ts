import { getUser, recordVisit, renameUser } from "./store.ts";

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
    const id = readFlag(args, "--id") ?? "u1";
    if (command === "show") {
      const user = getUser(id);
      console.log(`${user.name} visits=${user.visits}`);
      return 0;
    }
    if (command === "rename") {
      const name = readFlag(args, "--name");
      if (!name) {
        throw new Error("rename requires --name");
      }
      const user = renameUser(id, name);
      console.log(`${user.name} visits=${user.visits}`);
      return 0;
    }
    if (command === "visit") {
      const user = recordVisit(id);
      console.log(`${user.name} visits=${user.visits}`);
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
