import { cx } from "../lib/cx";
import s from "./Logo.module.css";

/** The Tuckbox mark: a tuck box with a coin dropping in. Geometry matches brands/tuckbox/logo.py. */
export function TuckboxMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={cx(s.mark, className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <g stroke="var(--palette-liquorice-900)" strokeWidth="2.2" strokeLinejoin="round">
        <circle cx="25" cy="10" r="7.5" fill="var(--palette-sherbet-400)" />
        <circle cx="25" cy="10" r="3.4" fill="none" strokeWidth="1.8" />
        <rect x="4" y="18" width="36" height="22" rx="4" fill="var(--palette-raspberry-600)" />
        <rect x="2" y="15" width="40" height="7" rx="2.5" fill="var(--palette-parma-300)" />
        <rect x="18" y="26" width="8" height="5" rx="1.5" fill="var(--palette-white)" strokeWidth="2" />
      </g>
      <path d="M9 6.5l1.4 3.2M5 12.6l3.2.6M37.5 4.5l-1.6 3" stroke="var(--palette-liquorice-900)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** TuckboxLogo — mark + wordmark. `inverted` for dark surfaces (sidebar, dark mode). `tagline` adds the handwritten line. */
export function TuckboxLogo({ inverted, tagline, className }: { inverted?: boolean; tagline?: boolean; className?: string }) {
  return (
    <span className={cx(s.logo, inverted && s.inverted, className)} role="img" aria-label="Tuckbox">
      <TuckboxMark />
      <span className={s.words} aria-hidden>
        <span className={s.word}>tuck<span className={s.box}>box</span></span>
        {tagline && <span className={s.tagline}>money that keeps up</span>}
      </span>
    </span>
  );
}
