// Showcase demo data. Everything is fictional: Ayo, the merchants, the amounts.
import type { Transaction, BarDatum } from "../index";

export const user = { name: "Ayo Bello", first: "Ayo", detail: "Current account" };
export const balance = 214.36;
export const weeklyCap = { cap: 90, left: 62.1 };

export const transactions: Transaction[] = [
  { id: "tx-lumen", merchant: "Lumen Cinema", category: "Going out", date: "Today", time: "12:31", amount: -9.99, pending: true, avatarTone: "parma" },
  { id: "tx-slice-club", merchant: "Slice Club", category: "Going out", date: "Sun 6 Dec", time: "21:14", amount: -34.5, detail: "split with 2", roundUp: 0.5, avatarTone: "raspberry" },
  { id: "tx-sam", merchant: "Sam Okafor", category: "Money in", date: "Sun 6 Dec", time: "22:02", amount: 11.5, detail: "Slice Club split", avatarTone: "spearmint" },
  { id: "tx-vinyl", merchant: "Vinyl Attic", category: "Shopping", date: "Sat 5 Dec", time: "14:37", amount: -18, note: "no round-up", avatarTone: "parma" },
  { id: "tx-payday", merchant: "Payday: Corner Grind Ltd", category: "Money in", date: "Fri 4 Dec", time: "06:00", amount: 212.4, avatarTone: "spearmint" },
  { id: "tx-bus-fri", merchant: "Northline Buses", category: "Travel", date: "Fri 4 Dec", time: "08:12", amount: -4.8, roundUp: 0.2, avatarTone: "sherbet" },
  { id: "tx-kestrel", merchant: "Kestrel Mobile", category: "Bills", date: "Thu 3 Dec", time: "09:00", amount: -12, note: "monthly", avatarTone: "fizz" },
  { id: "tx-grind", merchant: "Corner Grind", category: "Food & drink", date: "Wed 2 Dec", time: "07:48", amount: -3.35, roundUp: 0.65, avatarTone: "sherbet" },
  { id: "tx-greenway", merchant: "Greenway Market", category: "Groceries", date: "Tue 1 Dec", time: "18:20", amount: -14.62, roundUp: 0.38, avatarTone: "parma" },
  { id: "tx-bus-mon", merchant: "Northline Buses", category: "Travel", date: "Mon 30 Nov", time: "08:09", amount: -4.8, roundUp: 0.2, avatarTone: "sherbet" },
];

export const spendingByDay: BarDatum[] = [
  { label: "Mon", value: 4.8 },
  { label: "Tue", value: 14.62 },
  { label: "Wed", value: 3.35 },
  { label: "Thu", value: 12 },
  { label: "Fri", value: 4.8 },
  { label: "Sat", value: 18 },
  { label: "Sun", value: 34.5, highlight: true },
];

export const pots = [
  { id: "festival", name: "Festival fund", saved: 186, goal: 300, goalNote: "by June", tag: "Round-ups", tone: "highlight" as const },
  { id: "phone", name: "New phone", saved: 240, goal: 650, tag: "£20 each payday", tone: "money-in" as const },
  { id: "rainy", name: "Rainy day", saved: 95, tag: "4.10% AER", note: "No goal. Earned £0.32 in November." },
];

export const bills = [
  { id: "gym", name: "Pulse Hall gym", due: "Thu 10 Dec", amount: 24 },
  { id: "streamly", name: "Streamly", due: "Mon 14 Dec", amount: 5.99 },
  { id: "kestrel", name: "Kestrel Mobile", due: "Sun 3 Jan", amount: 12 },
];

export const mates = [
  { id: "sam", name: "Sam Okafor", handle: "@samok", status: "paid" as const },
  { id: "jade", name: "Jade Lin", handle: "@jadelin", status: "waiting" as const },
  { id: "kai", name: "Kai Thomas", handle: "@kai.t", status: null },
];

export const categories = [
  { value: "all", label: "All" },
  { value: "Money in", label: "Money in" },
  { value: "Going out", label: "Going out" },
  { value: "Food & drink", label: "Food & drink" },
  { value: "Groceries", label: "Groceries" },
  { value: "Travel", label: "Travel" },
  { value: "Shopping", label: "Shopping" },
  { value: "Bills", label: "Bills" },
];
