# Tuckbox design system

Tuckbox is a money app for 16 to 24s: a current account, savings pots, round-ups and bill splitting. The look is playful neo-brutalism: flat sweet-shop colours, a 2.5px liquorice outline on everything you can touch, hard offset shadows with no blur, condensed heavy headings, and a few die-cut stickers. It is loud on purpose, but money is always shown plainly and precisely.

**Stack: React 18 + CSS Modules. The components do not use Tailwind.** Every component imports its own `*.module.css`; tokens are plain CSS custom properties in `styles/tokens.css`.

## Install

**Attached by Lovable (file copy):** components live at `src/design-system/tuckbox/`. Import the styling entry once, at the app root (for example in `src/main.tsx` or the main CSS file):

```ts
import "./design-system/tuckbox/styles/index.css"; // fonts + tokens + base reset; components bring their own CSS
```

Import components from `@/design-system/tuckbox` (the barrel `index.ts`), never from individual files.

If the app uses **Tailwind v4** and page code needs brand utilities (`bg-primary`, `text-h1`, `shadow-hard`, `rounded-lg`, `px-page`), also add this to the main CSS file **after** `@import "tailwindcss";`:

```css
@import "./design-system/tuckbox/styles/tailwind-theme.css";
```

**From the npm package (`@lovable-tech-field/tuckbox-ui`):**

```ts
import "@lovable-tech-field/tuckbox-ui/fonts.css";
import "@lovable-tech-field/tuckbox-ui/styles.css"; // precompiled: tokens, base reset, every component's CSS. No build tooling needed.
import { AppShell, Button, Amount } from "@lovable-tech-field/tuckbox-ui";
```

Tailwind v4 apps can add `@import "@lovable-tech-field/tuckbox-ui/tailwind-theme.css";` after `@import "tailwindcss";`. Tailwind v3 apps can use the preset: `presets: [require("@lovable-tech-field/tuckbox-ui/tailwind.preset")]`.

Runtime dependencies: React ≥18, Radix UI primitives, `lucide-react`, `@fontsource-variable/{bricolage-grotesque,figtree,caveat}`.

## Page structure (always)

1. Every signed-in screen is wrapped in **`AppShell`**. Never build a custom sidebar, top bar or mobile nav.
2. Every screen is a **template**, chosen by purpose:

| Screen purpose | Template |
| --- | --- |
| Home, insights, any overview with a balance or KPIs | `DashboardTemplate` (`hero` slot for the balance card) |
| Browse and inspect (activity, pots, payees, statements) | `ListDetailTemplate` |
| Send, split, top up, create a pot | `FormTemplate` (`numbered` for real steps, `summary` for the live total) |
| Card controls, profile, notifications | `SettingsTemplate` + `SettingsRow` in flat `Card`s |
| Sign up, sign in, verify | `AuthTemplate` (outside `AppShell`; `step` for multi-step sign-up) |

3. If no template fits, compose `Container` → `PageHeader` → `Section`s, laid out with `Grid`/`GridItem` or `Stack`. Never hand-roll page margins, max-widths or gutters.
4. Each page has exactly one `PageHeader` (one `h1`). Wrap one word of the title in `<mark>` for the raspberry highlight, at most once per page. Put the primary action **last** in `actions`.

## Money (non-negotiable)

- **Show every amount with `Amount`.** Never format money by hand. `formatMoney` / `formatPence` exist for strings (labels, aria).
- **Money in** gets a "+" and the Spearmint chip (`Amount` does this by default). **Money out** is plain foreground with a true minus sign (−). **Never show spending in red**: red means an error, not a purchase.
- Balances use `<Amount size="lg" />` (small pence). Lists use the default size. Amounts are always tabular figures.
- Round-ups are written "+65p to pots". Use `formatPence` for amounts under £1.
- Progress bars (`Meter`) only for things with a real goal or limit. A pot with no goal shows a note, never a full bar.
- Activity is a `TransactionList` (use `grouped` for date headers). Tabular reports (statements) use `ResponsiveTable`.
- Charts use `BarChart`: Parma bars, one Sherbet highlight. Spending is never drawn in Spearmint, because Spearmint means money in.

## Layout grid

- Breakpoints (min-width): `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1440`. Design and check at **390, 768 and 1440**.
- Grid: **4 columns** on mobile, **8** from `md`, **12** from `xl`. Use `Grid` + `GridItem span / spanMd / spanXl`.
- Page margin, gutter and section gap are responsive tokens (`--layout-page-margin`, `--layout-gutter`, `--layout-section-gap`). The layout components already apply them.
- Content widths: `Container size="content"` (1200, default), `"narrow"` (720, forms and settings), `"wide"` (1440, list/detail).
- Spacing is a 4px scale: `var(--space-1)` … `var(--space-24)`. Never use one-off pixel values.

## Mobile rules (below 768px)

- **Navigation:** `AppShell` switches to `MobileHeader` + `BottomNav` automatically: the first four nav items, then "More". Order `nav` by frequency of use (Home, Activity, Pots, Card).
- **Touch targets:** at least **44px** for everything interactive. Components already meet this; don't override control heights.
- **Thumb reach:** form actions go in `StickyActionBar` (`FormTemplate` does this). Dialogs become bottom sheets automatically.
- **Tables:** never a horizontally scrolling table on mobile. Use `TransactionList` or `ResponsiveTable`.
- **Overflow:** filters (`ChipGroup`) and tabs scroll sideways; they never wrap into rows. Use `Sheet side="bottom"` for filter panels and pickers.
- **No hover-only affordances.** Everything works by tap.
- **Type:** body is 16px on mobile so inputs never trigger iOS zoom. The heading ramp is fluid; don't add breakpoint-specific font sizes.
- **Safe areas:** use `--safe-top`, `--safe-bottom`, `--safe-left`, `--safe-right` for anything fixed to an edge. `AppShell`, `Sheet`, `Dialog` and `StickyActionBar` already do.

## Colour

- Use semantic roles only: `background`, `card`, `sunken` (the Fizz tint), `foreground`, `muted-foreground`, `primary` (raspberry: actions), `secondary` (sherbet), `highlight`, `money-in`, `success`, `warning`, `destructive`, `info`, `line`, `border`, `ring`, `sidebar`. In CSS: `var(--primary)`; with the Tailwind bridge: `bg-primary`.
- **`line`** is the brand line: the 2.5px outline (`var(--stroke-line)`) and the hard shadow colour. Every outlined object uses it. `border` is only for subtle dividers inside a surface.
- **Shadows mean "you can act on this".** Cards you tap, buttons and stickers get `--shadow-hard`; grouping cards are `Card tone="flat"` (outline, no shadow). Never use a soft or blurred shadow.
- **One Sherbet surface per screen** (`Card tone="sun"`, `Stat tone="sun"`): the thing that matters most.
- White text only on Raspberry or Liquorice. Spearmint, Sherbet and Parma always take liquorice text.
- Dark mode is the `.dark` class on `<html>`. Every role has a dark value (outlines and shadows turn lilac); never write per-component dark overrides.

## Decoration: stickers and bursts

- `Sticker` and `Burst` are the brand's decoration layer. They are what tokens can't carry, so use the components rather than recreating them.
- At most **two stickers per view**. A sticker overlaps a card corner and **never covers numbers or text** someone needs to read. Stickers are hidden from screen readers; never put information only in a sticker.
- At most **one burst per section**: step numbers (`FormTemplate numbered`), a hero backdrop, a "£0 fee" badge.
- `Hand` (Caveat) is for short annotations only ("your coffee paid for this"), never for instructions, labels or amounts.

## Typography

- Headings (`Heading level="display-xl"` … `"h3"`) and amounts use **Bricolage Grotesque**, heavy and condensed (78–80% width). `h4` and all UI text use **Figtree**, regular weight or heavier, never light.
- Buttons, badges, table headers and stickers use the uppercase label style (`overline`).
- Sentence case for headings and buttons' source text (the label style uppercases it).

## Components

- Buttons: `primary` (raspberry) for the one main action, `secondary` (sherbet) or `outline` for the rest, `ghost` for toolbars and icon buttons, `destructive` only inside a confirming `Dialog`. Labels are a verb plus a noun: "Split bill", "Add money".
- Forms: always `Field` (label, control, then hint or error). Money entry uses `<Input variant="amount" leading="£" />`.
- Status: `Badge tone` — money in, paid back → `money-in`; waiting, goals → `highlight`; frozen, declined → `danger`; interest, info → `info`.
- `PotCard` for savings pots, `BankCard` for the card, `Stat` for KPI tiles, `Alert` for account messages.

## Writing CSS in page code

Prefer components and templates. When a page needs its own styles, write a CSS Module next to the page and use the tokens: `border: var(--stroke-line) solid var(--line); box-shadow: var(--shadow-hard); border-radius: var(--radius-lg);`. To reuse the type ramp, compose it with a relative path, e.g. `composes: h3 from "../design-system/tuckbox/styles/type.module.css";`. Never use Tailwind's default palette or soft shadows.
