import { promises as fs } from "fs";
import path from "path";

export interface StoredOrderItem {
  description: string;
  quantity: number;
  amountTotal: number;
  currency: string;
}

export interface StoredOrder {
  id: string;
  stripeEventId: string;
  stripeSessionId: string;
  paymentIntentId?: string;
  customerEmail?: string;
  customerName?: string;
  amountTotal: number;
  currency: string;
  paymentStatus: string;
  items: StoredOrderItem[];
  createdAt: string;
}

interface OrdersDb {
  processedEventIds: string[];
  orders: StoredOrder[];
}

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "orders.json");

async function ensureDb(): Promise<OrdersDb> {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    const raw = await fs.readFile(dbPath, "utf8");
    const parsed = JSON.parse(raw) as OrdersDb;
    return {
      processedEventIds: parsed.processedEventIds ?? [],
      orders: parsed.orders ?? [],
    };
  } catch {
    const initial: OrdersDb = { processedEventIds: [], orders: [] };
    await fs.writeFile(dbPath, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

export async function hasProcessedEvent(eventId: string): Promise<boolean> {
  const db = await ensureDb();
  return db.processedEventIds.includes(eventId);
}

export async function persistOrder(order: StoredOrder): Promise<void> {
  const db = await ensureDb();

  if (db.processedEventIds.includes(order.stripeEventId)) {
    return;
  }

  db.processedEventIds.push(order.stripeEventId);
  db.orders.unshift(order);

  await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
}
