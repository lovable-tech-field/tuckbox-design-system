import { cx } from "../lib/cx";
import { formatMoney } from "../lib/money";
import s from "./BarChart.module.css";

export interface BarDatum {
  label: string;
  value: number;
  /** The one bar that matters (biggest day, this week). Sherbet. */
  highlight?: boolean;
}

export interface BarChartProps {
  data: BarDatum[];
  /** Accessible summary of what the chart shows, read instead of the bars. */
  summary: string;
  format?: (v: number) => string;
  /** Axis maximum; defaults to a round number above the largest value. */
  max?: number;
  height?: number;
  className?: string;
}

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

/**
 * BarChart — spending by day or category. Parma bars, one Sherbet highlight, three gridlines, value labels on bars
 * (only the highlighted label below 420px wide). Spending is never drawn in Spearmint: that colour means money in.
 */
export function BarChart({ data, summary, format = (v) => formatMoney(v, { trimZero: true }), max, height = 170, className }: BarChartProps) {
  const top = max ?? niceMax(Math.max(...data.map((d) => d.value)));
  return (
    <figure className={cx(s.chart, className)} role="img" aria-label={summary}>
      <div className={s.plot} style={{ height }} aria-hidden>
        {[0, 0.5, 1].map((f) => (
          <span key={f} className={s.grid} style={{ bottom: `${f * 100}%` }}>
            <em>{format(top * f)}</em>
          </span>
        ))}
        <div className={s.bars} style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
          {data.map((d) => (
            <div key={d.label} className={cx(s.bar, d.highlight && s.top)} style={{ height: `${(d.value / top) * 100}%` }}>
              <b>{format(d.value)}</b>
            </div>
          ))}
        </div>
      </div>
      <div className={s.axis} style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }} aria-hidden>
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </figure>
  );
}
