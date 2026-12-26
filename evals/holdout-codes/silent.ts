export function parseMode(raw: string): string {
  try {
    if (raw !== "on" && raw !== "off") {
      throw new Error(`invalid mode: ${raw}`);
    }
    return raw;
  } catch {
    return "off";
  }
}
