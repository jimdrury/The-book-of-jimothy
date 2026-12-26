// Vendored copy of a date library the repo did not need.
export default function dayjs(now = new Date()) {
  return {
    format(pattern: string): string {
      if (pattern !== "YYYY-MM-DD") {
        throw new Error(`unsupported pattern: ${pattern}`);
      }
      return now.toISOString().slice(0, 10);
    },
  };
}
