import * as React from "react";
import { Download, Search } from "lucide-react";
import {
  Amount, Avatar, Badge, Button, Card, Heading, CardContent, CardFooter, ChipGroup, Input, ListDetailTemplate, Sticker, TransactionList, formatPence, type Transaction,
} from "../index";
import { categories, mates, transactions } from "./data";
import s from "./pages.module.css";

function Detail({ t }: { t: Transaction }) {
  const split = t.id === "tx-slice-club";
  return (
    <Card style={{ position: "relative" }}>
      {split && <Sticker tone="raspberry" rotate={7} className={s.stickerCorner}>Bill split ✓</Sticker>}
      <CardContent>
        <div className={s.detailHead}>
          <Avatar name={t.merchant} tone={t.avatarTone} size="lg" />
          <div className={s.detailHeadText}>
            <Heading level="h2">{t.merchant}</Heading>
            <span className={s.muted}>{t.date}, {t.time} · {t.category}</span>
          </div>
        </div>
        <Amount value={t.amount} size="lg" signed chip={t.amount > 0} />
        <dl className={s.dl}>
          <dt>Card</dt><dd>•••• 4821, contactless</dd>
          <dt>Category</dt><dd>{t.category}</dd>
          {t.roundUp ? <><dt>Round-up</dt><dd>+{formatPence(t.roundUp)} to Festival fund</dd></> : null}
          <dt>Status</dt><dd>{t.pending ? "Pending" : "Completed"}</dd>
        </dl>
      </CardContent>
      {split && (
        <CardContent style={{ borderTop: "2px dashed var(--border)" }}>
          <Heading level="h4" as="h3">Split with 2 · £11.50 each</Heading>
          <ul>
            {mates.filter((m) => m.status).map((m) => (
              <li key={m.id} className={s.splitRow}>
                <Avatar name={m.name} size="sm" />
                <span className={s.grow}><b>{m.name}</b><span className={s.muted}>{m.handle}</span></span>
                {m.status === "paid" ? <Badge tone="money-in">Paid back</Badge> : <><Badge tone="highlight" variant="subtle">Waiting</Badge><Button size="sm" variant="outline">Nudge</Button></>}
              </li>
            ))}
          </ul>
        </CardContent>
      )}
      <CardFooter>
        <Button variant="ghost" size="sm">Report a problem</Button>
        {!split && t.amount < 0 && <Button size="sm" style={{ marginLeft: "auto" }}>Split this</Button>}
      </CardFooter>
    </Card>
  );
}

export function ActivityPage({ selectedId, onSelect }: { selectedId: string | null; onSelect: (id: string | null) => void }) {
  const [cat, setCat] = React.useState("all");
  const rows = transactions.filter((t) => cat === "all" || t.category === cat);
  const selected = transactions.find((t) => t.id === selectedId) ?? null;
  return (
    <ListDetailTemplate
      title="Activity"
      description="Everything in and out of your current account."
      actions={<Button variant="outline"><Download /> Statement</Button>}
      toolbar={
        <>
          <Input leading={<Search />} placeholder="Search merchants or amounts" aria-label="Search activity" />
          <ChipGroup label="Filter by category" options={categories.map((c) => ({ ...c, count: c.value === "all" ? transactions.length : transactions.filter((t) => t.category === c.value).length }))} value={cat} onValueChange={setCat} />
        </>
      }
      list={<Card tone="flat"><CardContent><TransactionList transactions={rows} grouped onSelect={(t) => onSelect(t.id)} selectedId={selectedId} /></CardContent></Card>}
      detail={selected ? <Detail t={selected} /> : null}
      emptyDetail="Pick a transaction to see the details, the round-up and who's split it."
      detailOpen={!!selected}
      onBack={() => onSelect(null)}
      backLabel="Activity"
    />
  );
}
