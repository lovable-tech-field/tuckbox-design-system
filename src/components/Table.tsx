import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./Table.module.css";

export const Table = React.forwardRef<HTMLTableElement, React.TableHTMLAttributes<HTMLTableElement> & { density?: "comfortable" | "compact" }>(
  ({ className, density = "comfortable", ...props }, ref) => (
    <div className={s.wrap}>
      <table ref={ref} data-density={density} className={cx(s.table, className)} {...props} />
    </div>
  ),
);
Table.displayName = "Table";
export const TableHeader = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <thead {...p} className={cx(s.thead, p.className)} />;
export const TableBody = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <tbody {...p} />;
export const TableRow = (p: React.HTMLAttributes<HTMLTableRowElement>) => <tr {...p} className={cx(s.tr, p.className)} />;
export const TableHead = (p: React.ThHTMLAttributes<HTMLTableCellElement>) => <th {...p} className={cx(s.th, p.className)} />;
export const TableCell = (p: React.TdHTMLAttributes<HTMLTableCellElement>) => <td {...p} className={cx(s.td, p.className)} />;

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  /** Right-align with tabular figures (money). */
  numeric?: boolean;
  /** The card title on mobile. Exactly one column should set this. */
  primary?: boolean;
  hideOnMobile?: boolean;
  mobileFullWidth?: boolean;
}

export interface ResponsiveTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  density?: "comfortable" | "compact";
  empty?: React.ReactNode;
  caption?: string;
}

/** ResponsiveTable — a table from md, a card list below md. Required for any tabular data that must work on mobile. */
export function ResponsiveTable<T>({ columns, rows, rowKey, onRowClick, density, empty, caption }: ResponsiveTableProps<T>) {
  const primary = columns.find((c) => c.primary) ?? columns[0];
  const rest = columns.filter((c) => c !== primary && !c.hideOnMobile);
  if (rows.length === 0 && empty) return <>{empty}</>;
  return (
    <>
      <div className={s.desktop}>
        <Table density={density}>
          {caption && <caption className={s.caption}>{caption}</caption>}
          <TableHeader>
            <TableRow>{columns.map((c) => <TableHead key={c.key} className={cx(c.numeric && s.num)}>{c.header}</TableHead>)}</TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={rowKey(r)} onClick={onRowClick ? () => onRowClick(r) : undefined} className={cx(onRowClick && s.clickable)}>
                {columns.map((c) => <TableCell key={c.key} className={cx(c.numeric && s.num)}>{c.cell(r)}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ul className={s.cards}>
        {rows.map((r) => {
          const inner = (
            <>
              <div className={s.cardMain}>
                <div className={s.cardTitle}>{primary.cell(r)}</div>
                <dl className={s.dl}>
                  {rest.map((c) => (
                    <div key={c.key} className={cx(s.dlItem, c.mobileFullWidth && s.full)}>
                      <dt>{c.header}</dt>
                      <dd className={cx(c.numeric && s.tab)}>{c.cell(r)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {onRowClick && <ChevronRight className={s.chev} aria-hidden />}
            </>
          );
          return (
            <li key={rowKey(r)}>
              {onRowClick ? <button type="button" className={s.cardBtn} onClick={() => onRowClick(r)}>{inner}</button> : <div className={s.cardBtn}>{inner}</div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
