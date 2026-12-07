import * as React from "react";
import { Bell, Plus, Search, Snowflake } from "lucide-react";
import {
  Alert, Amount, Avatar, Badge, BankCard, BarChart, Burst, Button, Card, CardContent, CardHeader, CardTitle, Checkbox, ChipGroup, Container, Dialog,
  DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose, Field, Hand, Heading, Input, Meter, PageHeader,
  PotCard, ResponsiveTable, Select, Stat, Sticker, Switch, Tabs, TabsContent, TabsList, TabsTrigger, Text, type Column,
} from "../index";
import { spendingByDay } from "./data";
import s from "./pages.module.css";

type Statement = { month: string; in: number; out: number; saved: number };
const statements: Statement[] = [
  { month: "November 2026", in: 1024.8, out: -861.33, saved: 118.4 },
  { month: "October 2026", in: 980.1, out: -912.75, saved: 64.1 },
  { month: "September 2026", in: 1110, out: -1004.62, saved: 90.25 },
];
const cols: Column<Statement>[] = [
  { key: "m", header: "Month", cell: (r) => r.month, primary: true },
  { key: "in", header: "In", cell: (r) => <Amount value={r.in} />, numeric: true },
  { key: "out", header: "Out", cell: (r) => <Amount value={r.out} />, numeric: true },
  { key: "saved", header: "To pots", cell: (r) => <Amount value={r.saved} signed={false} chip={false} />, numeric: true },
];
const swatches = [
  ["Liquorice", "--palette-liquorice-900", "#1A1433"], ["Raspberry", "--palette-raspberry-600", "#C81E5B"], ["Sherbet lemon", "--palette-sherbet-400", "#FFC22E"],
  ["Spearmint", "--palette-spearmint-400", "#14A8B4"], ["Parma violet", "--palette-parma-300", "#B4C2F2"], ["Fizz", "--palette-liquorice-50", "#F2EFFF"],
];

export function ComponentsPage() {
  const [chip, setChip] = React.useState("all");
  return (
    <Container style={{ display: "flex", flexDirection: "column", gap: "var(--layout-section-gap)" }}>
      <PageHeader eyebrow="tuckbox-ui v0.1" title={<>Component <mark>gallery</mark></>} description="Every component in the package, in its real states. CSS Modules, no Tailwind." />
      <div className={s.gallery}>
        <Card tone="flat"><CardHeader><CardTitle>Colour</CardTitle></CardHeader><CardContent>
          <div className={s.swatches}>{swatches.map(([n, v, h]) => <div key={n} className={s.swatch}><i style={{ background: `var(${v})` }} /><div><b>{n}</b><span>{h}</span></div></div>)}</div>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Type</CardTitle></CardHeader><CardContent>
          <Heading level="display">Split the <mark>bill.</mark></Heading>
          <Heading level="h3">Section title · h3</Heading>
          <Text>Body text in Figtree, regular weight. Corner Grind · Wed 07:48 · +65p to pots.</Text>
          <Hand>your coffee paid for this</Hand>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Buttons</CardTitle></CardHeader><CardContent>
          <div className={s.row}><Button><Plus /> Add money</Button><Button variant="secondary">New pot</Button><Button variant="outline">Split</Button><Button variant="ghost">Cancel</Button></div>
          <div className={s.row}><Button size="sm">Small</Button><Button size="lg">Large</Button><Button variant="outline" size="icon" aria-label="Search"><Search /></Button><Button variant="destructive"><Snowflake /> Cancel card</Button><Button disabled>Disabled</Button></div>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Badges and money</CardTitle></CardHeader><CardContent>
          <div className={s.row}><Badge>Neutral</Badge><Badge tone="primary">New</Badge><Badge tone="highlight">Round-ups</Badge><Badge tone="money-in">Paid back</Badge><Badge tone="danger">Frozen</Badge><Badge tone="info">4.10% AER</Badge></div>
          <div className={s.row}><Badge variant="subtle" tone="highlight">Waiting</Badge><Badge variant="subtle" tone="money-in" dot>Online</Badge><Badge variant="subtle" tone="danger">Declined</Badge><Badge variant="subtle">Pending</Badge></div>
          <div className={s.row}><Amount value={214.36} size="lg" /><Amount value={212.4} /><Amount value={-34.5} /><Amount value={0.65} size="sm" /></div>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Form controls</CardTitle></CardHeader><CardContent>
          <Field label="Search"><Input leading={<Search />} placeholder="Merchants or amounts" /></Field>
          <Field label="Amount"><Input variant="amount" leading="£" defaultValue="34.50" /></Field>
          <Field label="Payee" error="Choose who you're paying."><Select options={[{ value: "sam", label: "Sam Okafor" }, { value: "jade", label: "Jade Lin" }]} /></Field>
          <div className={s.row}><Switch defaultChecked aria-label="Round-ups" /><Switch aria-label="Freeze" /><Checkbox defaultChecked aria-label="Sam" /><Checkbox aria-label="Kai" /></div>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Tabs and chips</CardTitle></CardHeader><CardContent>
          <Tabs defaultValue="week"><TabsList><TabsTrigger value="week">This week</TabsTrigger><TabsTrigger value="month">This month</TabsTrigger><TabsTrigger value="year">This year</TabsTrigger></TabsList>
            <TabsContent value="week"><Text tone="muted" variant="body-sm">Spent £92.07 in the last 7 days.</Text></TabsContent><TabsContent value="month">November</TabsContent><TabsContent value="year">2026</TabsContent></Tabs>
          <ChipGroup label="Category" value={chip} onValueChange={setChip} options={[{ value: "all", label: "All", count: 10 }, { value: "in", label: "Money in", count: 2 }, { value: "out", label: "Going out", count: 2 }, { value: "travel", label: "Travel", count: 2 }]} />
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Stickers and bursts</CardTitle></CardHeader><CardContent>
          <div className={s.stickerStage}>
            <Sticker rotate={-6}>No small print</Sticker><Sticker tone="raspberry" rotate={5}>Bill split ✓</Sticker><Sticker tone="paper" hand rotate={-3}>+65p rounded up</Sticker>
            <Sticker tone="spearmint" shape="round" rotate={9}><b style={{ fontSize: 30 }}>£0</b><span>monthly<br />fee</span></Sticker>
            <Burst size={84}>1</Burst><Burst size={84} tone="spearmint" points={12}>2</Burst><Burst size={84} tone="raspberry" points={20} depth={0.84}>3</Burst>
          </div>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Alerts</CardTitle></CardHeader><CardContent>
          <Alert tone="success" title="Sam paid you back £11.50">For Slice Club on Sunday.</Alert>
          <Alert tone="warning" title="80% of your weekly cap used" action={<Button size="sm" variant="outline">Change cap</Button>}>You have £18.00 left until Monday.</Alert>
          <Alert tone="danger" title="Payment declined">Online payments are switched off for this card.</Alert>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Stats, pots and meters</CardTitle></CardHeader><CardContent>
          <div className={s.two}><Stat label="Rounded up" value={<Amount value={1.93} size="lg" />} delta="Into Festival fund" tone="sun" /><Stat label="Spent" value={<Amount value={92.07} size="lg" />} delta="Last 7 days" tone="tint" /></div>
          <PotCard name="Festival fund" saved={186} goal={300} goalNote="by June" tag={<Badge tone="highlight">Round-ups</Badge>} />
          <Meter value={28} max={90} tone="info" label="£27.90 spent" valueLabel="£62.10 left" aria-label="Cap" />
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Cards, avatars, dialog</CardTitle></CardHeader><CardContent>
          <div className={s.row}><BankCard holder="Ayo B." last4="4821" /><BankCard holder="Ayo B." last4="4821" frozen tone="ink" /></div>
          <div className={s.row}><Avatar name="Sam Okafor" /><Avatar name="Jade Lin" /><Avatar name="Kai Thomas" /><Avatar name="Payday" tone="spearmint"><Bell /></Avatar><Avatar name="Ayo Bello" size="lg" /></div>
          <Dialog><DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent><DialogHeader><DialogTitle>Move £20 to New phone?</DialogTitle><DialogDescription>It comes out of your available balance today.</DialogDescription></DialogHeader>
              <DialogFooter><DialogClose asChild><Button variant="outline">Not now</Button></DialogClose><Button>Move £20</Button></DialogFooter></DialogContent></Dialog>
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>Chart</CardTitle></CardHeader><CardContent>
          <BarChart data={spendingByDay} summary="Spending by day, last 7 days. Highest on Sunday, £34.50." />
        </CardContent></Card>
        <Card tone="flat"><CardHeader><CardTitle>ResponsiveTable</CardTitle></CardHeader><CardContent>
          <ResponsiveTable columns={cols} rows={statements} rowKey={(r) => r.month} caption="Monthly statements" />
        </CardContent></Card>
      </div>
    </Container>
  );
}
