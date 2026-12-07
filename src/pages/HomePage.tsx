import { ArrowRight, Plus, Split } from "lucide-react";
import {
  Amount, BankCard, BarChart, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, DashboardTemplate, Badge,
  Meter, PotCard, Section, Stat, Sticker, TransactionList, formatMoney,
} from "../index";
import { balance, bills, pots, spendingByDay, transactions, user, weeklyCap } from "./data";
import s from "./pages.module.css";

export function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <DashboardTemplate
      title={<>Morning, <mark>{user.first}</mark></>}
      description="Monday 7 December. Payday was Friday; your next bill is the gym on Thursday."
      hero={
        <Card tone="raspberry">
          <div className={s.balanceHero}>
            <div className={s.balanceMain}>
              <span className={s.balanceLabel}>Available to spend</span>
              <Amount value={balance} size="lg" style={{ fontSize: "clamp(52px, 40px + 3vw, 84px)" }} />
              <div className={s.balanceCap}>
                <Meter value={weeklyCap.cap - weeklyCap.left} max={weeklyCap.cap} tone="highlight" aria-label="Weekly spending cap used"
                  label={`${formatMoney(weeklyCap.left)} left this week`} valueLabel={`cap ${formatMoney(weeklyCap.cap, { trimZero: true })}`} />
              </div>
              <div className={s.quick}>
                <Button variant="secondary"><Plus /> Add money</Button>
                <Button variant="outline" onClick={() => onNavigate("split")}><Split /> Split a bill</Button>
              </div>
            </div>
            <div className={s.cardSide} aria-hidden>
              <BankCard holder="Ayo B." last4="4821" tone="sherbet" />
              <Sticker hand tone="paper" rotate={-6} className={s.cardSticker}>+65p rounded up</Sticker>
            </div>
          </div>
        </Card>
      }
      kpis={
        <>
          <Stat label="Spent, last 7 days" value={<Amount value={92.07} size="lg" />} delta="£23 of it is owed back from the pizza split" tone="tint" />
          <Stat label="Paid in" value={<Amount value={223.9} size="lg" />} delta="Payday and one split paid back" tone="tint" />
          <Stat label="Rounded up" value={<Amount value={1.93} size="lg" />} delta="All into Festival fund" tone="sun" />
          <Stat label="Bills this week" value={<Amount value={24} size="lg" />} delta="Pulse Hall gym on Thursday" tone="tint" />
        </>
      }
      primary={
        <>
          <Card>
            <CardHeader>
              <CardTitle>Spending by day</CardTitle>
              <CardDescription>Mon 30 Nov to Sun 6 Dec. Sunday was the pizza you split.</CardDescription>
            </CardHeader>
            <CardContent>
              <BarChart data={spendingByDay} summary="Spending by day: Monday £4.80, Tuesday £14.62, Wednesday £3.35, Thursday £12, Friday £4.80, Saturday £18, Sunday £34.50." />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent>
              <TransactionList transactions={transactions.slice(0, 5)} />
            </CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("activity")}>See all activity <ArrowRight /></Button>
            </CardFooter>
          </Card>
        </>
      }
      aside={
        <>
          <Section title="Pots" actions={<Button variant="ghost" size="sm" onClick={() => onNavigate("pots")}>All pots</Button>}>
            {pots.slice(0, 2).map((p) => (
              <PotCard key={p.id} name={p.name} saved={p.saved} goal={p.goal} goalNote={p.goalNote} tone={p.tone} tag={<Badge tone={p.tone === "highlight" ? "highlight" : "money-in"}>{p.tag}</Badge>} />
            ))}
          </Section>
          <Card tone="flat">
            <CardHeader><CardTitle>Coming up</CardTitle></CardHeader>
            <CardContent>
              <ul>
                {bills.map((b) => (
                  <li key={b.id} className={s.billRow}>
                    <span className={s.billMain}><b>{b.name}</b><span className={s.billDue}>{b.due}</span></span>
                    <Amount value={-b.amount} />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </>
      }
    />
  );
}
