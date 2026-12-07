// Showcase router: ?page=<id>&theme=dark. Used by the dev server and the screenshot script. Not part of the package.
import * as React from "react";
import { ArrowLeftRight, Bell, CreditCard, House, PiggyBank, Search, Shapes, Split } from "lucide-react";
import { AppShell, Button, type NavItem } from "./index";
import { user } from "./pages/data";
import { HomePage } from "./pages/HomePage";
import { ActivityPage } from "./pages/ActivityPage";
import { PotsPage } from "./pages/PotsPage";
import { SplitPage } from "./pages/SplitPage";
import { CardPage } from "./pages/CardPage";
import { SignUpPage } from "./pages/SignUpPage";
import { ComponentsPage } from "./pages/ComponentsPage";

const nav: NavItem[] = [
  { id: "home", label: "Home", icon: House },
  { id: "activity", label: "Activity", icon: ArrowLeftRight },
  { id: "pots", label: "Pots", icon: PiggyBank },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "split", label: "Split a bill", icon: Split, badge: "1" },
  { id: "components", label: "Components", icon: Shapes },
];
const titles: Record<string, string> = { home: "Home", activity: "Activity", pots: "Pots", card: "Card", split: "Split a bill", components: "Components" };

function useQuery() {
  const [q, setQ] = React.useState(() => new URLSearchParams(window.location.search));
  React.useEffect(() => {
    const on = () => setQ(new URLSearchParams(window.location.search));
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, []);
  const set = (k: string, v: string | null) => {
    const n = new URLSearchParams(window.location.search);
    if (v === null) n.delete(k);
    else n.set(k, v);
    if (k === "page") n.delete("id");
    window.history.pushState(null, "", `?${n}`);
    setQ(n);
    window.scrollTo(0, 0);
  };
  return [q, set] as const;
}

export function App() {
  const [q, set] = useQuery();
  const page = q.get("page") ?? "home";
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", q.get("theme") === "dark");
  }, [q]);

  if (page === "sign-up") return <SignUpPage />;

  const body = (() => {
    switch (page) {
      case "activity": return <ActivityPage selectedId={q.get("id")} onSelect={(id) => set("id", id)} />;
      case "pots": return <PotsPage />;
      case "split": return <SplitPage />;
      case "card": return <CardPage />;
      case "components": return <ComponentsPage />;
      default: return <HomePage onNavigate={(p) => set("page", p)} />;
    }
  })();

  return (
    <AppShell
      nav={nav}
      activeId={titles[page] ? page : "home"}
      onNavigate={(id) => set("page", id)}
      title={titles[page] ?? "Home"}
      user={user}
      headerActions={
        <>
          <Button variant="ghost" size="icon" aria-label="Search"><Search /></Button>
          <Button variant="ghost" size="icon" aria-label="Notifications"><Bell /></Button>
        </>
      }
    >
      {body}
    </AppShell>
  );
}
