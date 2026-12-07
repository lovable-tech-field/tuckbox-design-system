import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { cx } from "../lib/cx";
import { Container, PageHeader } from "../layouts/Primitives";
import s from "./Templates.module.css";

export interface ListDetailTemplateProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Search and ChipGroup above the list. */
  toolbar?: React.ReactNode;
  list: React.ReactNode;
  /** Detail for the selected item, or null. */
  detail: React.ReactNode | null;
  emptyDetail?: React.ReactNode;
  /** Mobile only: whether the detail view is pushed over the list. */
  detailOpen: boolean;
  /** Mobile back button (pops the detail). */
  onBack: () => void;
  /** Used in the back button: "Back to Activity". */
  backLabel?: string;
}

/**
 * ListDetailTemplate — browse and inspect (activity, pots, payees).
 * lg+: list (5 cols) and detail (7 cols) side by side. <lg: list only; selecting pushes the detail with a back button.
 */
export function ListDetailTemplate({ title, description, actions, toolbar, list, detail, emptyDetail, detailOpen, onBack, backLabel }: ListDetailTemplateProps) {
  return (
    <Container size="wide" className={s.page}>
      <div className={cx(detailOpen && s.hideBelowLg)}>
        <PageHeader title={title} description={description} actions={actions} />
      </div>
      <div className={s.ldGrid}>
        <div className={cx(s.ldList, detailOpen && s.hideBelowLg)}>
          {toolbar}
          {list}
        </div>
        <div className={cx(s.ldDetail, !detailOpen && s.hideBelowLg)}>
          <button type="button" className={s.back} onClick={onBack}>
            <ArrowLeft aria-hidden /> {backLabel ? `Back to ${backLabel}` : "Back"}
          </button>
          <div className={s.ldSticky}>{detail ?? <div className={s.ldEmpty}>{emptyDetail ?? "Select an item to see its details."}</div>}</div>
        </div>
      </div>
    </Container>
  );
}
