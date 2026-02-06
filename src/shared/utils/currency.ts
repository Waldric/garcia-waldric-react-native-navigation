export function formatCurrency(amount: number, currency = "PHP"): string {
  return amount.toLocaleString("en-PH", {
    style: "currency",
    currency,
  });
}
