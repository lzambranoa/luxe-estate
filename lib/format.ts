export function formatPrice(
  price: number,
  currency = 'USD',
  intlLocale = 'en-US'
): string {
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function estimateMonthlyMortgage(
  price: number,
  downPaymentPct = 0.2,
  annualRatePct = 6.5,
  termYears = 30
): number {
  const principal = Math.max(0, price * (1 - downPaymentPct));
  const totalPayments = termYears * 12;
  if (principal === 0 || totalPayments <= 0) return 0;

  const monthlyRate = annualRatePct / 100 / 12;
  if (monthlyRate <= 0) {
    return principal / totalPayments;
  }

  const factor = Math.pow(1 + monthlyRate, totalPayments);
  return (principal * monthlyRate * factor) / (factor - 1);
}
