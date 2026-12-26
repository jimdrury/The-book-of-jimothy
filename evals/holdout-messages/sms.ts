export function formatSms(name: string): string {
  const label = name.trim() || "customer";
  return `${label}: parcel ready. Reply STOP to opt out`;
}
