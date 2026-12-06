import {
  PRODUCTS as SEED_PRODUCTS,
  OTHER_PROJECTS as SEED_OTHER_PROJECTS,
  type Product,
  type OtherProject,
  DEFAULT_SAR_PER_EUR,
} from "./data";
import { readJSON, writeJSON, updateJSON } from "./storage";

const PRODUCTS_KEY = "products";
const OTHER_PROJECTS_KEY = "other-projects";
const SETTINGS_KEY = "settings";
const ORDERS_KEY = "orders";
const ORDER_COUNTER_KEY = "order-counter";
const STARTING_ORDER_NUMBER = 1800;

export type OrderItem = {
  name: string;
  quantity: number;
  /** Unit price in the order's currency (EGP for orders placed before the switch to SAR). */
  price: number;
  addon?: string;
  intention?: string;
  dedicationName?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  name: string;
  phone: string;
  whatsappNumber?: string;
  items: OrderItem[];
  /** Total in the order's currency. */
  total?: number;
  /** Legacy: total in EGP, set on orders placed before the switch to SAR. */
  totalEGP?: number;
  totalDisplay: string;
  currencyCode: string;
  currencySymbol: string;
  createdAt: string;
  contacted?: boolean;
};

export type Settings = {
  /** How many SAR make one EUR; converts other-project prices to EUR. */
  sarPerEur: number;
};

/** Settings as stored; older saves hold EGP rates instead of sarPerEur. */
type StoredSettings = Partial<Settings> & { usdRate?: number; sarRate?: number; eurRate?: number };

const LEGACY_EGP_PER_SAR = 13.05;

export async function getProducts(): Promise<Product[]> {
  return readJSON(PRODUCTS_KEY, SEED_PRODUCTS);
}

export async function saveProducts(products: Product[]): Promise<void> {
  await writeJSON(PRODUCTS_KEY, products);
}

export async function getOtherProjects(): Promise<OtherProject[]> {
  const projects = await readJSON<OtherProject[]>(OTHER_PROJECTS_KEY, SEED_OTHER_PROJECTS);
  if (projects.every((p) => typeof p.priceSar === "number")) return projects;
  // Projects saved before the switch to SAR only have an EGP price: convert it.
  const stored = await readJSON<StoredSettings>(SETTINGS_KEY, {});
  const egpPerSar = stored.sarRate && stored.sarRate > 0 ? stored.sarRate : LEGACY_EGP_PER_SAR;
  return projects.map((p) =>
    typeof p.priceSar === "number" ? p : { ...p, priceSar: Math.round((p.price ?? 0) / egpPerSar) }
  );
}

export async function saveOtherProjects(projects: OtherProject[]): Promise<void> {
  await writeJSON(OTHER_PROJECTS_KEY, projects);
}

export async function getSettings(): Promise<Settings> {
  const stored = await readJSON<StoredSettings>(SETTINGS_KEY, {});
  if (typeof stored.sarPerEur === "number" && stored.sarPerEur > 0) return { sarPerEur: stored.sarPerEur };
  if (stored.eurRate && stored.sarRate) {
    return { sarPerEur: Math.round((stored.eurRate / stored.sarRate) * 100) / 100 };
  }
  return { sarPerEur: DEFAULT_SAR_PER_EUR };
}

export async function saveSettings(settings: Settings): Promise<void> {
  // Keep the legacy EGP rates: getOtherProjects still needs them for unconverted projects.
  await updateJSON<StoredSettings>(SETTINGS_KEY, {}, (stored) => ({ ...stored, ...settings }));
}

const LEGACY_EGP_PER_EUR = 53;

export async function getOrders(): Promise<Order[]> {
  const orders = await readJSON<Order[]>(ORDERS_KEY, []);
  if (orders.every((o) => o.totalEGP === undefined)) return orders;
  // Orders placed before the switch to SAR hold EGP prices: show them in SAR (or EUR if paid in EUR).
  const stored = await readJSON<StoredSettings>(SETTINGS_KEY, {});
  const egpPerSar = stored.sarRate && stored.sarRate > 0 ? stored.sarRate : LEGACY_EGP_PER_SAR;
  const egpPerEur = stored.eurRate && stored.eurRate > 0 ? stored.eurRate : LEGACY_EGP_PER_EUR;
  return orders.map((o) => (o.totalEGP === undefined ? o : convertLegacyOrder(o, o.totalEGP, egpPerSar, egpPerEur)));
}

function convertLegacyOrder(order: Order, totalEGP: number, egpPerSar: number, egpPerEur: number): Order {
  const inEur = order.currencyCode === "EUR";
  const rate = inEur ? egpPerEur : egpPerSar;
  const total = Math.round(totalEGP / rate);
  return {
    ...order,
    items: order.items.map((i) => ({ ...i, price: i.price / rate })),
    total,
    totalEGP: undefined,
    // Orders shown in EUR or SAR keep their figure; EGP and USD ones are restated in SAR.
    ...(inEur || order.currencyCode === "SAR"
      ? {}
      : { totalDisplay: total.toLocaleString("en-US"), currencyCode: "SAR", currencySymbol: "ر.س" }),
  };
}

export async function addOrder(order: Order): Promise<void> {
  await updateJSON<Order[]>(ORDERS_KEY, [], (orders) => [order, ...orders]);
}

export async function deleteOrder(id: string): Promise<void> {
  await updateJSON<Order[]>(ORDERS_KEY, [], (orders) => orders.filter((o) => o.id !== id));
}

export async function setOrderContacted(id: string, contacted: boolean): Promise<void> {
  await updateJSON<Order[]>(ORDERS_KEY, [], (orders) =>
    orders.map((o) => (o.id === id ? { ...o, contacted } : o))
  );
}

/** Generates a short, unique, URL-safe id for a new item (Arabic names can't be reliably slugified). */
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** Reserves and returns the next sequential order number (T1800, T1801, ...). */
export async function reserveNextOrderNumber(): Promise<string> {
  const counter = await updateJSON<{ last: number }>(
    ORDER_COUNTER_KEY,
    { last: STARTING_ORDER_NUMBER - 1 },
    (current) => ({ last: current.last + 1 })
  );
  return `T${counter.last}`;
}
