export function parseCount(raw: string): number {
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`invalid count: ${raw}`);
  }
  return value;
}
