import * as React from "react";
import { cx } from "../lib/cx";
import { Container, PageHeader } from "../layouts/Primitives";
import s from "./Templates.module.css";

export interface DashboardTemplateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Full-width lead block: the balance card and quick actions on Home. */
  hero?: React.ReactNode;
  /** 2–4 <Stat> or <PotCard> tiles. 1-up on small phones, 2-up from 480, 4-up from xl. */
  kpis?: React.ReactNode;
  /** Main content (chart, TransactionList). 8 of 12 columns on xl. */
  primary: React.ReactNode;
  /** Secondary panel (pots, bills due). 4 of 12 on xl; below primary on mobile and tablet. */
  aside?: React.ReactNode;
}

/**
 * DashboardTemplate — overview screens (Home, Insights).
 * Mobile: header → hero → tiles → primary → aside. xl: tiles 4-up, primary 8 cols + aside 4 cols.
 */
export function DashboardTemplate({ title, description, actions, hero, kpis, primary, aside }: DashboardTemplateProps) {
  return (
    <Container className={s.page}>
      <PageHeader title={title} description={description} actions={actions} />
      {hero && <div className={s.hero}>{hero}</div>}
      {kpis && <div className={s.kpis}>{kpis}</div>}
      <div className={s.dashGrid}>
        <div className={cx(s.primary, !aside && s.primaryFull)}>{primary}</div>
        {aside && <div className={s.aside}>{aside}</div>}
      </div>
    </Container>
  );
}
