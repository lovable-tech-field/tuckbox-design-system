import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./Switch.module.css";

/** Switch — on/off that takes effect immediately (freeze card, round-ups). Visual 52×30; hit area 44px. */
export const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitive.Root>, React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>>(
  ({ className, ...props }, ref) => (
    <SwitchPrimitive.Root ref={ref} className={cx(s.switch, className)} {...props}>
      <SwitchPrimitive.Thumb className={s.thumb} />
    </SwitchPrimitive.Root>
  ),
);
Switch.displayName = "Switch";

/** Checkbox — for choices confirmed by a submit button (terms, which mates to split with). */
export const Checkbox = React.forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>>(
  ({ className, ...props }, ref) => (
    <CheckboxPrimitive.Root ref={ref} className={cx(s.checkbox, className)} {...props}>
      <CheckboxPrimitive.Indicator className={s.indicator}>
        <Check aria-hidden strokeWidth={3.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  ),
);
Checkbox.displayName = "Checkbox";
