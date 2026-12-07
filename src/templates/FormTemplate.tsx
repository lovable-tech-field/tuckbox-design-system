import * as React from "react";
import { cx } from "../lib/cx";
import { Container, PageHeader, StickyActionBar } from "../layouts/Primitives";
import { Burst } from "../components/Burst";
import s from "./Templates.module.css";

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  content: React.ReactNode;
}

export interface FormTemplateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  sections: FormSection[];
  /** Number the sections with small bursts. Only when the sections are real steps in order. */
  numbered?: boolean;
  /** Live summary ("Each pays £11.50"). Sticky beside the form on lg; above the actions on mobile. */
  summary?: React.ReactNode;
  /** Cancel + submit. Pinned to the thumb zone on mobile; inline on md+. Submit goes LAST. */
  actions: React.ReactNode;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  /** Set when the shell shows a BottomNav, so the action bar sits above it. */
  withBottomNav?: boolean;
}

/**
 * FormTemplate — create and send flows (split a bill, new pot, send money).
 * Mobile: one column, summary, actions pinned to the bottom. lg+: form in 8 columns, summary card sticky in 4.
 * Inside a section, pair short fields with <Grid> or a two-column Stack from md.
 */
export function FormTemplate({ title, description, sections, numbered, summary, actions, onSubmit, withBottomNav }: FormTemplateProps) {
  return (
    <Container className={s.page}>
      <PageHeader title={title} description={description} />
      <form onSubmit={onSubmit} className={cx(s.formGrid, summary && s.withSummary)} noValidate>
        <div className={s.formMain}>
          {sections.map((sec, i) => (
            <section key={sec.id} aria-labelledby={`${sec.id}-title`} className={s.formSection}>
              <div className={s.formSectionHead}>
                {numbered && <Burst size={44} points={12} depth={0.78} tone={(["sherbet", "spearmint", "parma", "raspberry"] as const)[i % 4]} className={s.stepBurst} aria-hidden>{i + 1}</Burst>}
                <div>
                  <h2 id={`${sec.id}-title`} className={s.formSectionTitle}>{sec.title}</h2>
                  {sec.description && <p className={s.formSectionDescription}>{sec.description}</p>}
                </div>
              </div>
              <div className={s.formFields}>{sec.content}</div>
            </section>
          ))}
        </div>
        {summary && <aside className={s.summary}>{summary}</aside>}
        <div className={s.formActions}>
          <StickyActionBar aboveBottomNav={withBottomNav}>{actions}</StickyActionBar>
        </div>
      </form>
    </Container>
  );
}
