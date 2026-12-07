import * as React from "react";
import { cx } from "../lib/cx";
import { formatMoney } from "../lib/money";
import { Amount } from "./Amount";
import { Meter, type MeterProps } from "./Meter";
import s from "./PotCard.module.css";

export interface PotCardProps {
  name: string;
  /** Pounds saved. */
  saved: number;
  /** Goal in pounds. Without one there is no progress bar (a full bar would claim the pot is finished). */
  goal?: number;
  /** "by June" etc., shown after the goal. */
  goalNote?: string;
  /** Top-left tag: <Badge tone="highlight">Round-ups</Badge>. */
  tag?: React.ReactNode;
  tone?: MeterProps["tone"];
  /** Line shown instead of the progress row when there is no goal: "Earns 4.10% AER". */
  note?: React.ReactNode;
  footer?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

/** PotCard — a savings pot: name, amount saved, progress to its goal. */
export function PotCard({ name, saved, goal, goalNote, tag, tone = "highlight", note, footer, onClick, className }: PotCardProps) {
  const pct = goal ? Math.round((saved / goal) * 100) : null;
  const Tag: React.ElementType = onClick ? "button" : "article";
  return (
    <Tag className={cx(s.pot, onClick && s.interactive, className)} onClick={onClick} type={onClick ? "button" : undefined}>
      {tag && <div className={s.tag}>{tag}</div>}
      <h3 className={s.name}>{name}</h3>
      <Amount value={saved} size="lg" />
      {goal ? (
        <Meter value={saved} max={goal} tone={tone} aria-label={`${name}: ${pct}% of goal`} label={`of ${formatMoney(goal, { trimZero: true })}${goalNote ? ` ${goalNote}` : ""}`} valueLabel={`${pct}%`} />
      ) : (
        note && <p className={s.note}>{note}</p>
      )}
      {footer && <div className={s.footer}>{footer}</div>}
    </Tag>
  );
}
