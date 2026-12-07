import { cx } from "../lib/cx";
import s from "./ChipGroup.module.css";

export interface ChipOption {
  value: string;
  label: string;
  count?: number;
}

export interface ChipGroupProps {
  options: ChipOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name for the group, e.g. "Filter by category". */
  label: string;
  className?: string;
}

/** ChipGroup — single-choice filter chips (aria-pressed). Scrolls sideways on mobile; never wraps into rows. */
export function ChipGroup({ options, value, onValueChange, label, className }: ChipGroupProps) {
  return (
    <div role="group" aria-label={label} className={cx(s.group, className)}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} className={s.chip} onClick={() => onValueChange(o.value)}>
          {o.label}
          {o.count !== undefined && <span className={s.count}>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
