import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cx } from "../lib/cx";
import { formatPence } from "../lib/money";
import { Avatar, type AvatarTone } from "./Avatar";
import { Amount } from "./Amount";
import s from "./TransactionList.module.css";

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  /** Display date, e.g. "Sun 6 Dec". Rows are grouped by it when `grouped`. */
  date: string;
  time?: string;
  /** Pounds; negative is money out. */
  amount: number;
  /** Extra meta after the category: "split with 2". */
  detail?: string;
  /** Round-up moved to pots, in pounds (0.5 = 50p). */
  roundUp?: number;
  /** Right-hand sub-line when there is no round-up: "reminder sent Tue". */
  note?: string;
  pending?: boolean;
  avatarTone?: AvatarTone;
  /** Replace the merchant initials (e.g. a £ icon for payday). */
  icon?: React.ReactNode;
}

export interface TransactionListProps {
  transactions: Transaction[];
  /** Makes rows buttons; the selected one gets aria-current. */
  onSelect?: (t: Transaction) => void;
  selectedId?: string | null;
  /** Insert a date header between days. */
  grouped?: boolean;
  empty?: React.ReactNode;
  className?: string;
}

/** TransactionList — the activity feed. Merchant, category and time on the left; Amount and round-up on the right. */
export function TransactionList({ transactions, onSelect, selectedId, grouped, empty, className }: TransactionListProps) {
  if (transactions.length === 0) return <div className={s.empty}>{empty ?? "No transactions."}</div>;
  const rows: React.ReactNode[] = [];
  let last = "";
  for (const t of transactions) {
    if (grouped && t.date !== last) {
      rows.push(<li key={`h-${t.date}`} className={s.day}>{t.date}</li>);
      last = t.date;
    }
    const inner = (
      <>
        <Avatar name={t.merchant} tone={t.avatarTone}>{t.icon}</Avatar>
        <span className={s.main}>
          <span className={s.title}>{t.merchant}</span>
          <span className={s.meta}>{[t.category, grouped ? t.time : [t.date, t.time].filter(Boolean).join(", "), t.detail].filter(Boolean).join(" · ")}</span>
        </span>
        <span className={s.right}>
          <Amount value={t.amount} />
          <span className={s.sub}>{t.pending ? "Pending" : t.roundUp ? `+${formatPence(t.roundUp)} to pots` : t.note}</span>
        </span>
        {onSelect && <ChevronRight className={s.chev} aria-hidden />}
      </>
    );
    rows.push(
      <li key={t.id}>
        {onSelect ? (
          <button type="button" className={s.row} aria-current={t.id === selectedId ? "true" : undefined} onClick={() => onSelect(t)}>{inner}</button>
        ) : (
          <div className={s.row}>{inner}</div>
        )}
      </li>,
    );
  }
  return <ul className={cx(s.list, className)}>{rows}</ul>;
}
