import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cx } from "../lib/cx";
import s from "./Label.module.css";

export const Label = React.forwardRef<React.ElementRef<typeof LabelPrimitive.Root>, React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>>(
  ({ className, ...props }, ref) => <LabelPrimitive.Root ref={ref} className={cx(s.label, className)} {...props} />,
);
Label.displayName = "Label";

export interface FieldProps {
  label: React.ReactNode;
  /** Help text under the control. Replaced by `error` when there is one. */
  hint?: React.ReactNode;
  error?: React.ReactNode;
  optional?: boolean;
  /** id for the control; generated when omitted. */
  id?: string;
  className?: string;
  /** One control: Input, Textarea, Select, Switch… It receives id, aria-describedby and aria-invalid. */
  children: React.ReactElement<any>;
}

/** Field — label, control, then hint or error. Every form control sits in one. */
export function Field({ label, hint, error, optional, id, className, children }: FieldProps) {
  const auto = React.useId();
  const cid = id ?? children.props.id ?? `f${auto.replace(/:/g, "")}`;
  const msgId = `${cid}-msg`;
  const control = React.cloneElement(children, {
    id: cid,
    "aria-describedby": hint || error ? msgId : children.props["aria-describedby"],
    "aria-invalid": error ? true : children.props["aria-invalid"],
  });
  return (
    <div className={cx(s.field, className)}>
      <Label htmlFor={cid}>
        {label}
        {optional && <span className={s.optional}>Optional</span>}
      </Label>
      {control}
      {(error || hint) && <p id={msgId} className={cx(s.hint, error && s.error)}>{error ?? hint}</p>}
    </div>
  );
}
