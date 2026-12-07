import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./Sheet.module.css";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetTitle = DialogPrimitive.Title;
export const SheetDescription = DialogPrimitive.Description;

export interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** bottom (mobile menus, filters, pickers) · left (navigation) · right (detail panels, md+) */
  side?: "bottom" | "left" | "right";
  title: string;
  hideTitle?: boolean;
}

/** Sheet — edge-anchored panel: the mobile pattern for menus, filters and the "More" navigation. */
export const SheetContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, SheetContentProps>(
  ({ side = "bottom", title, hideTitle, className, children, ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={s.overlay} data-tb-motion="fade" />
      <DialogPrimitive.Content ref={ref} data-tb-motion={`sheet-${side}`} className={cx(s.content, s[side], className)} {...props}>
        {side === "bottom" && <span className={s.grabber} aria-hidden />}
        <div className={cx(s.head, hideTitle && s.srOnly)}>
          <DialogPrimitive.Title className={s.title}>{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close className={s.close} aria-label="Close">
            <X aria-hidden />
          </DialogPrimitive.Close>
        </div>
        <DialogPrimitive.Description className={s.srOnly}>{title}</DialogPrimitive.Description>
        <div className={s.body}>{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  ),
);
SheetContent.displayName = "SheetContent";
