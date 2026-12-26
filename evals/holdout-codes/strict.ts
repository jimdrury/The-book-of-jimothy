export function parseLevel(raw: string): number {
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`invalid level: ${raw}`);
  }
  return value;
}
