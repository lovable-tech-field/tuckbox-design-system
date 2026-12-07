import * as React from "react";
import { Eye } from "lucide-react";
import {
  Alert, BankCard, Button, Card, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose,
  Meter, Select, SettingsRow, SettingsTemplate, Sticker, Switch, formatMoney,
} from "../index";
import { weeklyCap } from "./data";
import s from "./pages.module.css";

const sections = [
  { id: "card", label: "Card" },
  { id: "caps", label: "Spending caps" },
  { id: "notifications", label: "Notifications" },
  { id: "profile", label: "Profile" },
  { id: "security", label: "Security" },
];

export function CardPage() {
  const [active, setActive] = React.useState("card");
  const [frozen, setFrozen] = React.useState(false);
  return (
    <SettingsTemplate
      title="Card"
      description="Freeze it, cap it, or report it lost. Changes take effect straight away."
      nav={sections}
      activeId={active}
      onNavigate={setActive}
      lead={
        <div className={s.cardLead}>
          <BankCard holder="Ayo B." last4="4821" frozen={frozen} />
          {!frozen && <Sticker tone="sherbet" rotate={8} style={{ position: "absolute", top: 8, right: "12%" }}>Apple Pay ✓</Sticker>}
        </div>
      }
    >
      {frozen && <Alert tone="info" title="Your card is frozen">Payments and cash withdrawals are blocked. Direct debits still go out.</Alert>}
      <Card tone="flat">
        <SettingsRow inline label="Freeze card" description="Blocks payments until you unfreeze. Use it if your card goes missing." control={<Switch checked={frozen} onCheckedChange={setFrozen} aria-label="Freeze card" />} />
        <SettingsRow inline label="Contactless" description="Tap to pay up to £100." control={<Switch defaultChecked aria-label="Contactless" />} />
        <SettingsRow inline label="Online payments" control={<Switch defaultChecked aria-label="Online payments" />} />
        <SettingsRow inline label="Gambling block" description="Blocks betting sites and apps. Takes 48 hours to turn off." control={<Switch defaultChecked aria-label="Gambling block" />} />
        <SettingsRow label="Card PIN" description="Shown for 10 seconds, then hidden." control={<Button variant="outline" size="sm"><Eye /> Show PIN</Button>} />
      </Card>
      <Card tone="flat">
        <SettingsRow label="Weekly spending cap" description="We nudge you at 80% and decline payments over the cap." control={<Select defaultValue="90" options={[{ value: "50", label: "£50 a week" }, { value: "90", label: "£90 a week" }, { value: "150", label: "£150 a week" }, { value: "none", label: "No cap" }]} aria-describedby="cap-desc" />} />
        <div style={{ padding: "0 var(--space-5) var(--space-5)" }}>
          <Meter value={weeklyCap.cap - weeklyCap.left} max={weeklyCap.cap} tone="info" label={`${formatMoney(weeklyCap.cap - weeklyCap.left)} spent`} valueLabel={`${formatMoney(weeklyCap.left)} left`} aria-label="Spending cap used this week" />
        </div>
      </Card>
      <Card tone="flat">
        <SettingsRow
          label="Report lost or stolen"
          description="Cancels this card for good and sends a new one in 3 working days."
          control={
            <Dialog>
              <DialogTrigger asChild><Button variant="outline" size="sm">Report card</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Cancel card ending 4821?</DialogTitle>
                  <DialogDescription>You can't undo this. Freeze the card instead if you think it might turn up.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild><Button variant="outline">Keep card</Button></DialogClose>
                  <Button variant="destructive">Cancel card</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          }
        />
      </Card>
    </SettingsTemplate>
  );
}
