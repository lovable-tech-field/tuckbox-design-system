// @lovable-tech-field/tuckbox-ui — public API. Lovable discovers components from this barrel.
// Styling: import "./styles/index.css" once (source copy) or the package's fonts.css + styles.css. Components bring their own CSS Modules.
export { cx } from "./lib/cx";
export { formatMoney, formatPence, type MoneyOptions } from "./lib/money";

// Components
export { Button, type ButtonProps, type ButtonVariant, type ButtonSize } from "./components/Button";
export { Input, Textarea, type InputProps } from "./components/Input";
export { Label, Field, type FieldProps } from "./components/Label";
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, type CardProps, type CardTone } from "./components/Card";
export { Badge, type BadgeProps, type BadgeTone } from "./components/Badge";
export { Alert, type AlertProps } from "./components/Alert";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/Tabs";
export { ChipGroup, type ChipGroupProps, type ChipOption } from "./components/ChipGroup";
export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "./components/Dialog";
export { Select, type SelectProps, type SelectOption } from "./components/Select";
export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, ResponsiveTable, type Column, type ResponsiveTableProps } from "./components/Table";
export { Avatar, type AvatarProps, type AvatarTone } from "./components/Avatar";
export { Switch, Checkbox } from "./components/Switch";
export { Heading, Text, Hand, type HeadingProps, type TextProps } from "./components/Typography";
export { Stat, type StatProps } from "./components/Stat";
export { Amount, type AmountProps } from "./components/Amount";
export { Meter, type MeterProps } from "./components/Meter";
export { Sticker, type StickerProps } from "./components/Sticker";
export { Burst, burstPolygon, type BurstProps } from "./components/Burst";
export { TuckboxLogo, TuckboxMark } from "./components/Logo";
export { BarChart, type BarChartProps, type BarDatum } from "./components/BarChart";
export { TransactionList, type TransactionListProps, type Transaction } from "./components/TransactionList";
export { PotCard, type PotCardProps } from "./components/PotCard";
export { BankCard, type BankCardProps } from "./components/BankCard";

// Layouts
export { Container, Stack, Grid, GridItem, PageHeader, Section, StickyActionBar, type ContainerProps, type StackProps, type GridItemProps, type PageHeaderProps, type SectionProps } from "./layouts/Primitives";
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle, SheetDescription, type SheetContentProps } from "./layouts/Sheet";
export { AppShell, Sidebar, MobileHeader, BottomNav, type AppShellProps, type NavItem, type AppShellUser } from "./layouts/AppShell";

// Templates
export { DashboardTemplate, type DashboardTemplateProps } from "./templates/DashboardTemplate";
export { ListDetailTemplate, type ListDetailTemplateProps } from "./templates/ListDetailTemplate";
export { FormTemplate, type FormTemplateProps, type FormSection } from "./templates/FormTemplate";
export { SettingsTemplate, SettingsRow, type SettingsTemplateProps, type SettingsNavItem } from "./templates/SettingsTemplate";
export { AuthTemplate, AuthCollage, type AuthTemplateProps } from "./templates/AuthTemplate";
