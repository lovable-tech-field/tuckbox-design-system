import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Sticker.module.css";

export interface StickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "sherbet" | "spearmint" | "raspberry" | "parma" | "paper";
  /** pill (default) or round badge */
  shape?: "pill" | "round";
  size?: "sm" | "md" | "lg";
  /** Tilt in degrees. Stickers are rarely straight: use −10…10. */
  rotate?: number;
  /** Handwritten (Caveat) instead of the uppercase label style. */
  hand?: boolean;
  /** Stickers are decorative and hidden from screen readers. Pass a label to make one announce itself. */
  label?: string;
}

/**
 * Sticker — die-cut badge with a white edge and hard shadow. The brand's decoration layer.
 * Rules: at most two per view, overlapping a card corner, never covering numbers or text you need to read.
 * Position it yourself (usually absolute, via className/style).
 */
export function Sticker({ tone = "sherbet", shape = "pill", size = "md", rotate = 0, hand, label, className, style, children, ...props }: StickerProps) {
  return (
    <span
      className={cx(s.sticker, s[tone], s[shape], s[size], hand && s.hand, className)}
      style={{ ...style, transform: `rotate(${rotate}deg)` }}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      {...props}
    >
      {children}
    </span>
  );
}
