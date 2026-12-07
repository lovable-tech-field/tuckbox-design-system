# @lovable-tech-field/tuckbox-ui

Tuckbox design system: React 18 + **CSS Modules** components, layouts and responsive page templates for a youth money app. Fictional demo brand for Lovable design-system engagements.

```ts
import "@lovable-tech-field/tuckbox-ui/fonts.css";
import "@lovable-tech-field/tuckbox-ui/styles.css";
import { AppShell, DashboardTemplate, Amount, Button } from "@lovable-tech-field/tuckbox-ui";
```

`styles.css` is precompiled: tokens, a small layered reset, and every component's CSS Module with stable `tb-*` class names. It needs no Tailwind or other CSS tooling in the consuming app. Tailwind v4 apps can opt into brand utilities with `tailwind-theme.css`; Tailwind v3 apps with `tailwind.preset`.

Usage rules (templates, money formatting, mobile, decoration): see `.lovable/system.md` in the source repo. Tokens are generated from `brands/tuckbox/tokens.json` in `sa-design-systems`.
