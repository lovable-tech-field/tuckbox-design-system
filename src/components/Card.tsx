import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Card.module.css";

export type CardTone = "default" | "flat" | "tint" | "sun" | "ink" | "raspberry";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** default: outline + hard shadow (things you act on) · flat: outline only (grouping, settings) · tint: Fizz ground ·
   *  sun: sherbet (one per screen) · ink: liquorice with light text · raspberry: brand moments (balance hero) */
  tone?: CardTone;
  /** Lifts on hover; use when the whole card is a link or button. */
  interactive?: boolean;
  as?: keyof JSX.IntrinsicElements;
}

/** Card — the main surface. A card gets a shadow only when you can act on it; grouping cards are `flat`. */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ tone = "default", interactive, as = "div", className, ...props }, ref) => {
  const Tag = as as React.ElementType;
  return <Tag ref={ref} className={cx(s.card, s[tone], interactive && s.interactive, className)} {...props} />;
});
Card.displayName = "Card";

export const CardHeader = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cx(s.header, className)} {...p} />;
export const CardTitle = ({ className, ...p }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className={cx(s.title, className)} {...p} />;
export const CardDescription = ({ className, ...p }: React.HTMLAttributes<HTMLParagraphElement>) => <p className={cx(s.description, className)} {...p} />;
export const CardContent = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cx(s.content, className)} {...p} />;
export const CardFooter = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => <div className={cx(s.footer, className)} {...p} />;
