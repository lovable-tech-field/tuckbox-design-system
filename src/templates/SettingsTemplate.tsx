import * as React from "react";
import { cx } from "../lib/cx";
import { Container, PageHeader } from "../layouts/Primitives";
import s from "./Templates.module.css";

export interface SettingsNavItem {
  id: string;
  label: string;
}

export interface SettingsTemplateProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  nav: SettingsNavItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  /** Optional lead visual above the rows (the BankCard on Card settings). */
  lead?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * SettingsTemplate — card controls, profile, notifications.
 * md+: section nav on the left (3 of 12), content in a narrow column. Mobile: section nav scrolls sideways under the header.
 * Content is <SettingsRow>s grouped in flat <Card>s.
 */
export function SettingsTemplate({ title = "Settings", description, nav, activeId, onNavigate, lead, children }: SettingsTemplateProps) {
  return (
    <Container className={s.page}>
      <PageHeader title={title} description={description} />
      <div className={s.setGrid}>
        <nav aria-label="Settings sections" className={s.setNav}>
          <ul className={s.setNavList}>
            {nav.map((n) => (
              <li key={n.id}>
                <button type="button" className={s.setNavItem} aria-current={n.id === activeId ? "page" : undefined} onClick={() => onNavigate(n.id)}>{n.label}</button>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.setBody}>
          {lead}
          {children}
        </div>
      </div>
    </Container>
  );
}

/** SettingsRow — label and description on the left, control on the right. Stacks on mobile unless `inline` (switches). */
export function SettingsRow({ label, description, control, inline }: { label: string; description?: React.ReactNode; control: React.ReactNode; inline?: boolean }) {
  return (
    <div className={cx(s.setRow, inline && s.setRowInline)}>
      <div className={s.setRowText}>
        <span className={s.setRowLabel}>{label}</span>
        {description && <span className={s.setRowDescription}>{description}</span>}
      </div>
      <div className={s.setRowControl}>{control}</div>
    </div>
  );
}
