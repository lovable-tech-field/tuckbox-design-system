import * as React from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { cx } from "../lib/cx";
import s from "./Alert.module.css";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: "info" | "success" | "warning" | "danger";
  title?: React.ReactNode;
  /** A button or link on the right (stacks below on mobile). */
  action?: React.ReactNode;
}

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleAlert };

/** Alert — inline message about the account or a form. Danger is for problems the user must fix, not for spending. */
export function Alert({ tone = "info", title, action, className, children, ...props }: AlertProps) {
  const Icon = icons[tone];
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cx(s.alert, s[tone], className)} {...props}>
      <Icon className={s.icon} aria-hidden />
      <div className={s.body}>
        {title && <p className={s.title}>{title}</p>}
        {children && <div className={s.text}>{children}</div>}
      </div>
      {action && <div className={s.action}>{action}</div>}
    </div>
  );
}
