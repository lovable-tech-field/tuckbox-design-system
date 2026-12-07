import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Input.module.css";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Content before the value: "£", an icon. */
  leading?: React.ReactNode;
  /** Content after the value: a unit, a button. */
  trailing?: React.ReactNode;
  /** "amount": large condensed figures for money entry (send, split, top up). */
  variant?: "default" | "amount";
}

/** Input — outlined field. Mobile height is 48px and text is 16px, so iOS never zooms. `className` goes on the outer box. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ leading, trailing, variant = "default", className, ...props }, ref) => (
  <span className={cx(s.box, variant === "amount" && s.amount, props.disabled && s.disabled, className)} data-invalid={props["aria-invalid"] ? "" : undefined}>
    {leading && <span className={s.affix}>{leading}</span>}
    <input ref={ref} className={s.input} inputMode={variant === "amount" ? "decimal" : props.inputMode} {...props} />
    {trailing && <span className={s.affix}>{trailing}</span>}
  </span>
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cx(s.textarea, className)} data-invalid={props["aria-invalid"] ? "" : undefined} {...props} />
));
Textarea.displayName = "Textarea";
