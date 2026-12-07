import { AuthTemplate, Button, Checkbox, Field, Input, Label } from "../index";
import s from "./pages.module.css";

export function SignUpPage() {
  return (
    <AuthTemplate
      step={{ current: 1, total: 3, label: "Your details" }}
      title="Open your account"
      description="Takes about five minutes. Have your passport or driving licence ready for step 2."
      footer={<>Already have an account? <a href="?page=home">Sign in</a></>}
    >
      <div className={s.two}>
        <Field label="First name"><Input autoComplete="given-name" defaultValue="Ayo" /></Field>
        <Field label="Last name"><Input autoComplete="family-name" defaultValue="Bello" /></Field>
      </div>
      <Field label="Date of birth" hint="You need to be 16 or over."><Input inputMode="numeric" placeholder="DD / MM / YYYY" autoComplete="bday" /></Field>
      <Field label="Mobile number" hint="We'll text you a code."><Input leading="+44" inputMode="tel" autoComplete="tel-national" placeholder="7700 900123" /></Field>
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
        <Checkbox id="terms" />
        <Label htmlFor="terms" style={{ fontWeight: 500 }}>I agree to the account terms and privacy notice.</Label>
      </div>
      <Button size="lg">Continue</Button>
    </AuthTemplate>
  );
}
