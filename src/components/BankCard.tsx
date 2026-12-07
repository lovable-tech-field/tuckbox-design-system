import { Snowflake } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./BankCard.module.css";

export interface BankCardProps {
  holder: string;
  last4: string;
  frozen?: boolean;
  tone?: "raspberry" | "ink" | "sherbet";
  className?: string;
}

/** BankCard — the physical card, drawn. Frozen cards get a hatched overlay and a sticker. */
export function BankCard({ holder, last4, frozen, tone = "raspberry", className }: BankCardProps) {
  return (
    <div className={cx(s.card, s[tone], frozen && s.frozen, className)} role="img" aria-label={`Tuckbox card ending ${last4}${frozen ? ", frozen" : ""}`}>
      <div className={s.top}>
        <span className={s.brand}>tuckbox</span>
        <svg className={s.contactless} viewBox="0 0 24 24" aria-hidden><path d="M8 7c2.5 3 2.5 7 0 10M12 5c3.5 4 3.5 10 0 14M16 3c4.5 5 4.5 13 0 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
      </div>
      <span className={s.chip} />
      <div className={s.foot}>
        <span>{holder}</span>
        <span className={s.num}>•••• {last4}</span>
      </div>
      {frozen && (
        <span className={s.frozenTag}>
          <Snowflake aria-hidden /> Frozen
        </span>
      )}
    </div>
  );
}
