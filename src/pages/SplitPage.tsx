import * as React from "react";
import { UserPlus } from "lucide-react";
import { Amount, Avatar, Button, Card, CardContent, CardHeader, CardTitle, Checkbox, ChipGroup, Field, FormTemplate, Input, Select, Text, formatMoney } from "../index";
import { mates, transactions } from "./data";
import s from "./pages.module.css";

export function SplitPage() {
  const [who, setWho] = React.useState<Record<string, boolean>>({ sam: true, jade: true, kai: false });
  const [mode, setMode] = React.useState("equal");
  const total = 34.5;
  const people = 1 + Object.values(who).filter(Boolean).length;
  const each = Math.round((total / people) * 100) / 100;
  const spends = transactions.filter((t) => t.amount < 0 && !t.pending).slice(0, 5);
  return (
    <FormTemplate
      title="Split a bill"
      description="Pick a payment, choose who was there, and Tuckbox sends each of them a link to pay you back."
      numbered
      withBottomNav
      onSubmit={(e) => e.preventDefault()}
      sections={[
        {
          id: "what",
          title: "What's it for?",
          content: (
            <>
              <Field label="Payment">
                <Select defaultValue="tx-slice-club" options={spends.map((t) => ({ value: t.id, label: `${t.merchant} · ${formatMoney(-t.amount)}`, hint: `${t.date}, ${t.time}` }))} />
              </Field>
              <Field label="Note for your mates" hint="They see this on the payment link." optional>
                <Input defaultValue="Pizza at Slice Club 🍕" />
              </Field>
            </>
          ),
        },
        {
          id: "who",
          title: "Who's in?",
          description: "You're included automatically.",
          content: (
            <Card tone="flat">
              {mates.map((m) => (
                <label key={m.id} className={s.mateRow} htmlFor={`mate-${m.id}`}>
                  <Avatar name={m.name} size="sm" />
                  <span className={s.grow}><b>{m.name}</b><span className={s.muted}>{m.handle}</span></span>
                  <Checkbox id={`mate-${m.id}`} checked={who[m.id]} onCheckedChange={(v) => setWho((w) => ({ ...w, [m.id]: v === true }))} aria-label={`Split with ${m.name}`} />
                </label>
              ))}
              <div className={s.mateRow}><Button variant="ghost" size="sm"><UserPlus /> Add someone</Button></div>
            </Card>
          ),
        },
        {
          id: "how",
          title: "How much?",
          content: (
            <>
              <ChipGroup label="How to split" value={mode} onValueChange={setMode} options={[{ value: "equal", label: "Equally" }, { value: "amount", label: "By amount" }, { value: "items", label: "By item" }]} />
              <Field label="Total" hint="Change it if you only want to split part of the bill.">
                <Input variant="amount" leading="£" defaultValue={total.toFixed(2)} />
              </Field>
            </>
          ),
        },
      ]}
      summary={
        <Card tone="sun">
          <CardHeader><CardTitle>Each pays <Amount value={each} size="md" signed={false} chip={false} /></CardTitle></CardHeader>
          <CardContent>
            <ul>
              <li className={s.summaryRow}><Avatar name="Ayo Bello" size="sm" tone="fizz" /><span className={s.grow}><b>You</b></span><Amount value={each} signed={false} chip={false} /></li>
              {mates.filter((m) => who[m.id]).map((m) => (
                <li key={m.id} className={s.summaryRow}><Avatar name={m.name} size="sm" /><span className={s.grow}><b>{m.name}</b></span><Amount value={each} signed={false} chip={false} /></li>
              ))}
            </ul>
            <Text variant="body-sm">They get a link by text. No app needed, and they pay by bank transfer.</Text>
          </CardContent>
        </Card>
      }
      actions={
        <>
          <Button variant="outline">Cancel</Button>
          <Button type="submit">Send {people - 1} requests</Button>
        </>
      }
    />
  );
}
