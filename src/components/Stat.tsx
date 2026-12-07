import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Stat.module.css";

export interface StatProps {
  label: string;
  /** Usually an <Amount size="lg" /> or a short figure. */
  value: React.ReactNode;
  /** One line of context: "£8.20 less than last week". */
  delta?: React.ReactNode;
  /** tint for most tiles; sun for the one that matters (once per screen). */
  tone?: "default" | "tint" | "sun" | "ink";
  icon?: React.ReactNode;
  className?: string;
}

/** Stat — a KPI tile: label, big figure, one line of context. Outlined, no shadow (it is read, not tapped). */
export function Stat({ label, value, delta, tone = "default", icon, className }: StatProps) {
  return (
    <div className={cx(s.stat, s[tone], className)}>
      <div className={s.top}>
        <span className={s.label}>{label}</span>
        {icon && <span className={s.icon} aria-hidden>{icon}</span>}
      </div>
      <div className={s.value}>{value}</div>
      {delta && <div className={s.delta}>{delta}</div>}
    </div>
  );
}
