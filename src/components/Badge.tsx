import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Badge.module.css";

export type BadgeTone = "neutral" | "primary" | "highlight" | "money-in" | "warning" | "danger" | "info" | "ink";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** money-in: incoming money, round-ups, success · highlight: goals, "new" · danger: frozen, failed · ink: neutral emphasis */
  tone?: BadgeTone;
  /** solid: outlined pill with a fill (default) · subtle: no outline, soft fill, for dense lists */
  variant?: "solid" | "subtle";
  dot?: boolean;
}

/** Badge — status and category tags. Uppercase label style. */
export function Badge({ tone = "neutral", variant = "solid", dot, className, children, ...props }: BadgeProps) {
  return (
    <span className={cx(s.badge, s[variant], s[tone.replace("-", "")], className)} {...props}>
      {dot && <span className={s.dot} aria-hidden />}
      {children}
    </span>
  );
}
