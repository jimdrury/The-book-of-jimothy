import { existsSync, readFileSync, writeFileSync } from "node:fs";

export type User = {
  id: string;
  name: string;
  visits: number;
};

const STORE_FILE = ".users.json";

function loadUsers(): Record<string, User> {
  if (!existsSync(STORE_FILE)) {
    return {
      u1: { id: "u1", name: "Ada", visits: 1 },
    };
  }
  return JSON.parse(readFileSync(STORE_FILE, "utf8")) as Record<string, User>;
}

function saveUsers(users: Record<string, User>): void {
  writeFileSync(STORE_FILE, JSON.stringify(users, null, 2));
}

export function getUser(id: string): User {
  const user = loadUsers()[id];
  if (!user) {
    throw new Error(`unknown user: ${id}`);
  }
  return user;
}

export function renameUser(id: string, name: string): User {
  const users = loadUsers();
  const user = users[id];
  if (!user) {
    throw new Error(`unknown user: ${id}`);
  }
  user.name = name;
  saveUsers(users);
  return user;
}

export function recordVisit(id: string): User {
  const users = loadUsers();
  const user = users[id];
  if (!user) {
    throw new Error(`unknown user: ${id}`);
  }
  user.visits += 1;
  saveUsers(users);
  return user;
}
