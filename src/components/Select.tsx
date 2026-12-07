import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./Select.module.css";

export interface SelectOption {
  value: string;
  label: string;
  /** Second line in the list, e.g. a sort code or a balance. */
  hint?: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

/** Select — one choice from a short list. Same box as Input; works inside Field (the id goes to the trigger). */
export function Select({ options, value, defaultValue, onValueChange, placeholder = "Choose…", id, disabled, className, ...aria }: SelectProps) {
  return (
    <SelectPrimitive.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled}>
      <SelectPrimitive.Trigger id={id} className={cx(s.trigger, className)} data-invalid={aria["aria-invalid"] ? "" : undefined} {...aria}>
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon asChild>
          <ChevronDown className={s.chevron} aria-hidden />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className={s.content} position="popper" sideOffset={8}>
          <SelectPrimitive.Viewport className={s.viewport}>
            {options.map((o) => (
              <SelectPrimitive.Item key={o.value} value={o.value} className={s.item}>
                <span className={s.itemText}>
                  <SelectPrimitive.ItemText>{o.label}</SelectPrimitive.ItemText>
                  {o.hint && <span className={s.hint}>{o.hint}</span>}
                </span>
                <SelectPrimitive.ItemIndicator className={s.indicator}>
                  <Check aria-hidden />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
