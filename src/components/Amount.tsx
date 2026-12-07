import * as React from "react";
import { cx } from "../lib/cx";
import { formatMoney } from "../lib/money";
import s from "./Amount.module.css";

export interface AmountProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Pounds: 12.5 is £12.50. Negative is money out. */
  value: number;
  /** lg: balances (small pence) · md: list amounts · sm: inline */
  size?: "lg" | "md" | "sm";
  /** Show "+" on money in. On by default for md and sm. */
  signed?: boolean;
  /** Put positive amounts in the Spearmint money-in chip. On by default for md and sm. */
  chip?: boolean;
  /** Drop ".00" on whole amounts (goals, caps). */
  trimZero?: boolean;
  currency?: string;
}

/**
 * Amount — the only way money is shown. Tabular figures, a true minus sign, and the money-in rule:
 * incoming money gets "+" and a Spearmint chip; outgoing money stays plain foreground (never red).
 */
export function Amount({ value, size = "md", signed, chip, trimZero, currency, className, ...props }: AmountProps) {
  const isSigned = signed ?? size !== "lg";
  const isChip = (chip ?? size !== "lg") && value > 0 && isSigned;
  const text = formatMoney(value, { currency, signed: isSigned, trimZero });
  const dot = text.lastIndexOf(".");
  const content = size === "lg" && dot > 0 ? <>{text.slice(0, dot)}<span className={s.pence}>{text.slice(dot)}</span></> : text;
  return <span className={cx(s.amount, s[size], isChip && s.chip, className)} {...props}>{content}</span>;
}
