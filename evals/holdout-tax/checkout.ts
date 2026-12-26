export function checkoutTotal(amount: number, member: boolean): number {
  if (member) {
    return amount * 1.2;
  }
  return amount * 1.2;
}
