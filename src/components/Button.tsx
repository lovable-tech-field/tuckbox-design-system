import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cx } from "../lib/cx";
import s from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary (raspberry): the one main action · secondary (sherbet) · outline · ghost (toolbars, icon buttons) · destructive (only inside a confirming Dialog) */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Full width. Mobile forms and sheets use this. */
  block?: boolean;
  /** Render the child element (e.g. a link) with button styling. */
  asChild?: boolean;
}

/**
 * Button — outlined, with a hard offset shadow. Hover lifts it; pressing moves it into its shadow.
 * Labels are a verb plus a noun ("Split bill", "Add money"), set in the condensed uppercase label style.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", block, asChild, className, type, ...props }, ref) => {
    const Comp: React.ElementType = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={cx(s.button, s[variant], s[size], block && s.block, className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
