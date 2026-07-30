import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "subscriptions.json");

export interface SubscriptionEntry {
  id: string;
  subscription: PushSubscriptionJSON;
  matchTitle: string;
  matchSlug: string;
  notifiedAt: string | null;
  createdAt: string;
}

function ensureDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readAll(): SubscriptionEntry[] {
  ensureDir();
  try {
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(raw) as SubscriptionEntry[];
  } catch {
    return [];
  }
}

function writeAll(entries: SubscriptionEntry[]): void {
  ensureDir();
  fs.writeFileSync(FILE_PATH, JSON.stringify(entries, null, 2), "utf-8");
}

export function addSubscription(entry: SubscriptionEntry): void {
  const entries = readAll();
  entries.push(entry);
  writeAll(entries);
}

export function getPending(): SubscriptionEntry[] {
  return readAll().filter((e) => e.notifiedAt === null);
}

export function markNotified(id: string): void {
  const entries = readAll();
  const idx = entries.findIndex((e) => e.id === id);
  if (idx !== -1) {
    entries[idx].notifiedAt = new Date().toISOString();
    writeAll(entries);
  }
}

export function getSubscriptionCount(): number {
  return readAll().length;
}
