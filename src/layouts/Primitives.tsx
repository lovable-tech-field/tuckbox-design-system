import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Primitives.module.css";

// ------------------------------------------------------------------ Container
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** content 1200 (default) · narrow 720 (forms, settings, reading) · wide 1440 (list/detail) · full */
  size?: "content" | "narrow" | "wide" | "full";
}
/** Container — centres content and applies the responsive page margin (16 / 32 / 40px). */
export function Container({ size = "content", className, ...props }: ContainerProps) {
  return <div className={cx(s.container, s[size], className)} {...props} />;
}

// ------------------------------------------------------------------ Stack
type Gap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | "gutter" | "section";
const gapVar = (g: Gap) => (g === "gutter" ? "var(--layout-gutter)" : g === "section" ? "var(--layout-section-gap)" : `var(--space-${g})`);
export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** responsive = column on mobile, row from md */
  direction?: "column" | "row" | "responsive";
  gap?: Gap;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
  as?: keyof JSX.IntrinsicElements;
}
/** Stack — flex layout on the 4px spacing scale. */
export function Stack({ direction = "column", gap = 4, align, justify, wrap, as = "div", className, style, ...props }: StackProps) {
  const Tag = as as React.ElementType;
  const j = justify === "between" ? "space-between" : justify === "start" ? "flex-start" : justify === "end" ? "flex-end" : justify;
  const a = align === "start" ? "flex-start" : align === "end" ? "flex-end" : align;
  return <Tag className={cx(s.stack, s[direction], wrap && s.wrap, className)} style={{ gap: gapVar(gap), alignItems: a, justifyContent: j, ...style }} {...props} />;
}

// ------------------------------------------------------------------ Grid
/** Grid — the 4 / 8 / 12-column layout grid with responsive gutters. Place children with GridItem. */
export function Grid({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx(s.grid, className)} {...props} />;
}
type Span4 = 1 | 2 | 3 | 4;
type Span8 = Span4 | 5 | 6 | 7 | 8;
type Span12 = Span8 | 9 | 10 | 11 | 12;
export interface GridItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Columns at mobile (of 4). Default 4. */
  span?: Span4;
  /** Columns from md (of 8). Default 8. */
  spanMd?: Span8;
  /** Columns from xl (of 12). Default 12. */
  spanXl?: Span12;
}
export function GridItem({ span = 4, spanMd = 8, spanXl = 12, className, ...props }: GridItemProps) {
  return <div className={cx(s.item, s[`s${span}`], s[`m${spanMd}`], s[`x${spanXl}`], className)} {...props} />;
}

// ------------------------------------------------------------------ PageHeader
export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Small label above the title. */
  eyebrow?: React.ReactNode;
  /** Buttons. On mobile they wrap below the title; the primary action goes LAST. */
  actions?: React.ReactNode;
  className?: string;
}
/** PageHeader — every screen starts with exactly one (it holds the page's h1). */
export function PageHeader({ title, description, eyebrow, actions, className }: PageHeaderProps) {
  return (
    <header className={cx(s.pageHeader, className)}>
      <div className={s.titles}>
        {eyebrow && <div className={s.eyebrow}>{eyebrow}</div>}
        <h1 className={s.h1}>{title}</h1>
        {description && <p className={s.description}>{description}</p>}
      </div>
      {actions && <div className={s.actions}>{actions}</div>}
    </header>
  );
}

// ------------------------------------------------------------------ Section
export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Right of the title: a "See all" link or one button. */
  actions?: React.ReactNode;
}
/** Section — a titled group within a page. Sections are separated by the section-gap token. */
export function Section({ title, description, actions, className, children, ...props }: SectionProps) {
  return (
    <section className={cx(s.section, className)} {...props}>
      {(title || actions) && (
        <div className={s.sectionHead}>
          <div className={s.titles}>
            {title && <h2 className={s.h2}>{title}</h2>}
            {description && <p className={s.sectionDescription}>{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

// ------------------------------------------------------------------ StickyActionBar
/** StickyActionBar — on mobile, pins primary actions to the thumb zone (above the bottom nav and safe area). Inline from md. */
export function StickyActionBar({ className, aboveBottomNav = false, children }: { className?: string; aboveBottomNav?: boolean; children: React.ReactNode }) {
  return <div className={cx(s.actionBar, aboveBottomNav && s.aboveNav, className)}>{children}</div>;
}
