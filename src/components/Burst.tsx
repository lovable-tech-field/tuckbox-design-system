import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Burst.module.css";

const cache = new Map<string, string>();
/** clip-path polygon for an n-point starburst; depth is the inner radius as a fraction of the outer. */
export function burstPolygon(points = 16, depth = 0.8): string {
  const key = `${points}:${depth}`;
  let v = cache.get(key);
  if (!v) {
    const pts: string[] = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 ? depth * 50 : 50;
      const a = (Math.PI * i) / points - Math.PI / 2;
      pts.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
    }
    v = `polygon(${pts.join(",")})`;
    cache.set(key, v);
  }
  return v;
}

export interface BurstProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "sherbet" | "spearmint" | "raspberry" | "parma";
  points?: number;
  depth?: number;
  /** Width and height (px number or CSS length). */
  size?: number | string;
  shadow?: boolean;
}

/** Burst — starburst with a hard shadow. One per section: step numbers, a hero backdrop, a "£0 fee" badge. */
export function Burst({ tone = "sherbet", points = 16, depth = 0.8, size = 96, shadow = true, className, style, children, ...props }: BurstProps) {
  const dim = typeof size === "number" ? `${size}px` : size;
  return (
    <span className={cx(s.wrap, shadow && s.shadow, className)} style={{ width: dim, height: dim, ...style }} {...props}>
      <span className={cx(s.burst, s[tone])} style={{ clipPath: burstPolygon(points, depth) }}>
        {children}
      </span>
    </span>
  );
}
