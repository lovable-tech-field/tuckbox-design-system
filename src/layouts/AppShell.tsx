import * as React from "react";
import { MoreHorizontal, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { TuckboxLogo, TuckboxMark } from "../components/Logo";
import { Avatar } from "../components/Avatar";
import { Sheet, SheetContent, SheetTrigger } from "./Sheet";
import s from "./AppShell.module.css";

export interface NavItem {
  id: string;
  label: string;
  /** A lucide-react icon or any component that takes className. */
  icon: React.ElementType;
  href?: string;
  /** Short count, e.g. "2". */
  badge?: string;
}

export interface AppShellUser {
  name: string;
  /** Second line, e.g. "Current account". */
  detail?: string;
  avatarSrc?: string;
}

export interface AppShellProps {
  nav: NavItem[];
  activeId: string;
  onNavigate?: (id: string) => void;
  user?: AppShellUser;
  /** Mobile header title (usually the page name). */
  title?: string;
  /** Right side of the desktop top bar and the mobile header (search, notifications). Icon buttons only. */
  headerActions?: React.ReactNode;
  /** Nav items in the mobile bottom bar before "More" (default 4). */
  mobileNavCount?: number;
  children: React.ReactNode;
}

/**
 * AppShell — the frame for every signed-in Tuckbox screen.
 * ≥1024 (lg): liquorice sidebar (248px) with labels, collapsible to a 76px rail · 768–1023 (md): rail ·
 * <768: MobileHeader on top, BottomNav (first `mobileNavCount` items + More sheet) at the bottom.
 * Page content goes in children; start it with a template, or <Container> + <PageHeader>.
 */
export function AppShell({ nav, activeId, onNavigate, user, title, headerActions, mobileNavCount = 4, children }: AppShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div className={s.shell} data-collapsed={collapsed ? "" : undefined}>
      <Sidebar nav={nav} activeId={activeId} onNavigate={onNavigate} user={user} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className={s.column}>
        <header className={s.topbar}>{headerActions}</header>
        <MobileHeader title={title} actions={headerActions} />
        <main className={s.main}>{children}</main>
      </div>
      <BottomNav nav={nav} activeId={activeId} onNavigate={onNavigate} count={mobileNavCount} />
    </div>
  );
}

function NavButton({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: (id: string) => void }) {
  const Icon = item.icon;
  const props = {
    "aria-current": active ? ("page" as const) : undefined,
    title: item.label,
    className: s.navItem,
    onClick: (e: React.MouseEvent) => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(item.id);
      }
    },
  };
  const inner = (
    <>
      <Icon className={s.navIcon} aria-hidden />
      <span className={s.navLabel}>{item.label}</span>
      {item.badge && <span className={s.navBadge}>{item.badge}</span>}
    </>
  );
  return item.href ? <a href={item.href} {...props}>{inner}</a> : <button type="button" {...props}>{inner}</button>;
}

/** Sidebar — md+ navigation. A 76px rail at md; full width with labels from lg unless collapsed. */
export function Sidebar({ nav, activeId, onNavigate, user, collapsed, onToggle }: {
  nav: NavItem[]; activeId: string; onNavigate?: (id: string) => void; user?: AppShellUser; collapsed?: boolean; onToggle?: () => void;
}) {
  return (
    <aside className={s.sidebar} data-collapsed={collapsed ? "" : undefined}>
      <div className={s.brandRow}>
        <span className={s.brandFull}><TuckboxLogo inverted /></span>
        <span className={s.brandMark}><TuckboxMark /></span>
        {onToggle && (
          <button type="button" className={s.toggle} onClick={onToggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {collapsed ? <PanelLeftOpen aria-hidden /> : <PanelLeftClose aria-hidden />}
          </button>
        )}
      </div>
      <nav className={s.nav} aria-label="Primary">
        {nav.map((item) => <NavButton key={item.id} item={item} active={item.id === activeId} onNavigate={onNavigate} />)}
      </nav>
      {user && (
        <div className={s.user}>
          <Avatar name={user.name} src={user.avatarSrc} size="sm" />
          <span className={s.userText}>
            <span className={s.userName}>{user.name}</span>
            {user.detail && <span className={s.userDetail}>{user.detail}</span>}
          </span>
        </div>
      )}
    </aside>
  );
}

/** MobileHeader — below 768 only. Mark, page title and up to two icon actions. Respects the top safe area. */
export function MobileHeader({ title, actions, leading }: { title?: string; actions?: React.ReactNode; leading?: React.ReactNode }) {
  return (
    <header className={s.mobileHeader}>
      {leading ?? <TuckboxMark className={s.mobileMark} />}
      <span className={s.mobileTitle}>{title}</span>
      {actions && <div className={s.mobileActions}>{actions}</div>}
    </header>
  );
}

/** BottomNav — below 768 only. Thumb-reach navigation; overflow goes into a "More" sheet. Order nav by frequency of use. */
export function BottomNav({ nav, activeId, onNavigate, count = 4 }: { nav: NavItem[]; activeId: string; onNavigate?: (id: string) => void; count?: number }) {
  const primary = nav.slice(0, nav.length > count + 1 ? count : nav.length);
  const overflow = nav.slice(primary.length);
  const overflowActive = overflow.some((i) => i.id === activeId);
  return (
    <nav aria-label="Primary" className={s.bottomNav}>
      <ul className={s.bottomList}>
        {primary.map((n) => {
          const Icon = n.icon;
          return (
            <li key={n.id}>
              <button type="button" className={s.tab} aria-current={n.id === activeId ? "page" : undefined} onClick={() => onNavigate?.(n.id)}>
                <span className={s.tabIcon}><Icon aria-hidden /></span>
                <span className={s.tabLabel}>{n.label}</span>
              </button>
            </li>
          );
        })}
        {overflow.length > 0 && (
          <li>
            <Sheet>
              <SheetTrigger className={s.tab} aria-current={overflowActive ? "page" : undefined}>
                <span className={s.tabIcon}><MoreHorizontal aria-hidden /></span>
                <span className={s.tabLabel}>More</span>
              </SheetTrigger>
              <SheetContent side="bottom" title="More">
                <ul className={s.moreList}>
                  {overflow.map((n) => {
                    const Icon = n.icon;
                    return (
                      <li key={n.id}>
                        <button type="button" className={s.moreItem} aria-current={n.id === activeId ? "page" : undefined} onClick={() => onNavigate?.(n.id)}>
                          <Icon aria-hidden />
                          <span>{n.label}</span>
                          {n.badge && <span className={s.moreBadge}>{n.badge}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </SheetContent>
            </Sheet>
          </li>
        )}
      </ul>
    </nav>
  );
}

