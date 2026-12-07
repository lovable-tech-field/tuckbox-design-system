import * as React from "react";
import { cx } from "../lib/cx";
import s from "./Avatar.module.css";

export type AvatarTone = "sherbet" | "spearmint" | "parma" | "raspberry" | "fizz";
const TONES: AvatarTone[] = ["sherbet", "spearmint", "parma", "raspberry"];

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  /** Colour; picked from the name when omitted so the same person or merchant always gets the same colour. */
  tone?: AvatarTone;
  /** Replace the initials, e.g. with an icon for "Payday". */
  children?: React.ReactNode;
  className?: string;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
const hash = (n: string) => [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Avatar — people, merchants and pots. Outlined circle with initials on a sweet-shop colour. */
export function Avatar({ name, src, size = "md", tone, children, className }: AvatarProps) {
  const t = tone ?? TONES[hash(name) % TONES.length]!;
  return (
    <span className={cx(s.avatar, s[size], s[t], className)} role="img" aria-label={name}>
      {src ? <img src={src} alt="" className={s.img} /> : children ?? <span aria-hidden>{initials(name)}</span>}
    </span>
  );
}
