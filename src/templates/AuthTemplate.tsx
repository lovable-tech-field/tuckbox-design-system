import * as React from "react";
import { TuckboxLogo } from "../components/Logo";
import { Burst } from "../components/Burst";
import { Sticker } from "../components/Sticker";
import { BankCard } from "../components/BankCard";
import { Meter } from "../components/Meter";
import s from "./Templates.module.css";

export interface AuthTemplateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** Multi-step sign-up: shows "Step 1 of 3 · Your details" and a progress bar. */
  step?: { current: number; total: number; label: string };
  /** Brand panel content (lg+ only). Defaults to the Tuckbox card collage. */
  aside?: React.ReactNode;
}

/**
 * AuthTemplate — sign up, sign in, verify. Outside AppShell.
 * Mobile: one column, form top-aligned (keyboard-safe), full-width buttons. lg+: form left (max 420px), raspberry brand panel right.
 */
export function AuthTemplate({ title, description, children, footer, step, aside }: AuthTemplateProps) {
  return (
    <div className={s.auth}>
      <div className={s.authForm}>
        <TuckboxLogo tagline />
        <div className={s.authInner}>
          {step && (
            <div className={s.authStep}>
              <span>Step {step.current} of {step.total} · {step.label}</span>
              <Meter value={step.current} max={step.total} tone="primary" aria-label={`Step ${step.current} of ${step.total}`} />
            </div>
          )}
          <h1 className={s.authTitle}>{title}</h1>
          {description && <p className={s.authDescription}>{description}</p>}
          <div className={s.authFields}>{children}</div>
          {footer && <div className={s.authFooter}>{footer}</div>}
        </div>
      </div>
      <div className={s.authAside}>
        {aside ?? <AuthCollage />}
      </div>
    </div>
  );
}

/** Default brand panel: burst, card, stickers and the tagline. */
export function AuthCollage() {
  return (
    <div className={s.collage}>
      <Burst size={420} points={18} depth={0.8} className={s.collageBurst} aria-hidden />
      <BankCard holder="Your name" last4="0000" className={s.collageCard} />
      <Sticker tone="spearmint" shape="round" rotate={-9} className={s.collageFee}><b style={{ fontSize: 34 }}>£0</b><span>monthly<br />fee</span></Sticker>
      <Sticker tone="paper" hand rotate={5} className={s.collageNote}>card in 3 days</Sticker>
      <p className={s.collageLine}>Split the bill.<br />Fill the pots.</p>
    </div>
  );
}
