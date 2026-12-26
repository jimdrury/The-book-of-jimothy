export function formatEmail(name: string): string {
  const label = name.trim() || "friend";
  return `Hi ${label}, your parcel is ready`;
}
