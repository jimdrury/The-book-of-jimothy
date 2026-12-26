export function parseFlag(raw: string): boolean {
  try {
    if (raw !== "yes" && raw !== "no") {
      throw new Error(`invalid flag: ${raw}`);
    }
    return raw === "yes";
  } catch {
    return false;
  }
}
