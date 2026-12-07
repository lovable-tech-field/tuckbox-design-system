import * as React from "react";
import { cx } from "../lib/cx";
import t from "../styles/type.module.css";
import s from "./Typography.module.css";

type HeadingLevel = "display-xl" | "display" | "h1" | "h2" | "h3" | "h4";
const headingClass: Record<HeadingLevel, string> = { "display-xl": t.displayXl!, display: t.display!, h1: t.h1!, h2: t.h2!, h3: t.h3!, h4: t.h4! };
const defaultTag: Record<HeadingLevel, keyof JSX.IntrinsicElements> = { "display-xl": "h1", display: "h1", h1: "h1", h2: "h2", h3: "h3", h4: "h4" };

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
  as?: keyof JSX.IntrinsicElements;
}
/** Heading — condensed Bricolage for display-xl…h3; Figtree bold for h4. Wrap one word in <mark> for the raspberry highlight. */
export function Heading({ level = "h2", as, className, ...props }: HeadingProps) {
  const Tag = (as ?? defaultTag[level]) as React.ElementType;
  return <Tag className={cx(headingClass[level], s.heading, className)} {...props} />;
}

type TextVariant = "body-lg" | "body" | "body-sm" | "caption" | "overline";
const textClass: Record<TextVariant, string> = { "body-lg": t.bodyLg!, body: t.body!, "body-sm": t.bodySm!, caption: t.caption!, overline: t.overline! };
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  tone?: "default" | "muted";
  as?: keyof JSX.IntrinsicElements;
}
export function Text({ variant = "body", tone = "default", as = "p", className, ...props }: TextProps) {
  const Tag = as as React.ElementType;
  return <Tag className={cx(textClass[variant], tone === "muted" && s.muted, className)} {...props} />;
}

/** Hand — Caveat annotation ("your coffee paid for this"). Decoration only: never the only place information appears. */
export function Hand({ className, as = "span", ...props }: React.HTMLAttributes<HTMLElement> & { as?: keyof JSX.IntrinsicElements }) {
  const Tag = as as React.ElementType;
  return <Tag className={cx(t.hand, s.hand, className)} {...props} />;
}
