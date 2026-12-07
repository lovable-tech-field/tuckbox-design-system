/** Money formatting for Tuckbox. Amounts are numbers in pounds (12.5 = £12.50). Uses a true minus sign (−). */
export interface MoneyOptions {
  currency?: string;
  /** Prefix positive amounts with "+" (money in). Negative amounts always get "−". */
  signed?: boolean;
  /** Drop ".00" on whole amounts (goals, caps). */
  trimZero?: boolean;
}

export function formatMoney(value: number, { currency = "GBP", signed = false, trimZero = false }: MoneyOptions = {}): string {
  const whole = trimZero && Number.isInteger(value);
  const f = new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
  const abs = f.format(Math.abs(value));
  if (value < 0) return `−${abs}`;
  return signed && value > 0 ? `+${abs}` : abs;
}

/** Pence as "65p" for round-ups and small amounts under £1. */
export function formatPence(value: number): string {
  return value < 1 ? `${Math.round(value * 100)}p` : formatMoney(value);
}
