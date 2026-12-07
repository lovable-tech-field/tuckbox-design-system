import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Meter.module.css";

export interface MeterProps {
  value: number;
  max?: number;
  /** highlight (savings goals) · money-in · info (caps, limits) · primary */
  tone?: "highlight" | "money-in" | "info" | "primary";
  size?: "md" | "lg";
  /** Left label under the bar: "£186.00 of £300". */
  label?: React.ReactNode;
  /** Right label under the bar: "62%". */
  valueLabel?: React.ReactNode;
  "aria-label"?: string;
  className?: string;
}

/** Meter — outlined progress bar for pots, spending caps and limits. Only for things with a real goal or limit. */
export function Meter({ value, max = 100, tone = "highlight", size = "md", label, valueLabel, className, ...aria }: MeterProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cx(s.meter, className)}>
      <div className={cx(s.track, s[size])} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={aria["aria-label"]}>
        <span className={cx(s.fill, s[tone.replace("-", "")])} style={{ width: `${pct}%` }} />
      </div>
      {(label || valueLabel) && (
        <div className={s.labels}>
          <span>{label}</span>
          <span>{valueLabel}</span>
        </div>
      )}
    </div>
  );
}
