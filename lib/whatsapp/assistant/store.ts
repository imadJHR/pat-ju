import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { record } from "../payload";

// A single interface supports process-local development and shared serverless state.
// Keys are hashes; raw phone numbers never appear in storage keys or logs.
export interface AssistantStore {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttlSeconds: number): Promise<void>;
  withLock<T>(key: string, work: () => Promise<T>): Promise<T>;
}

export function storageKey(kind: string, identity: string): string {
  return `lj:whatsapp:${kind}:${createHash("sha256").update(identity).digest("hex")}`;
}

export class MemoryAssistantStore implements AssistantStore {
  private entries = new Map<string, { value: unknown; expires: number }>();
  private locks = new Map<string, Promise<unknown>>();
  constructor(private readonly limit = 10000, private readonly now = Date.now) {}

  async get<T>(key: string): Promise<T | null> {
    const item = this.entries.get(key);
    if (!item || item.expires <= this.now()) { this.entries.delete(key); return null; }
    return structuredClone(item.value) as T;
  }

  async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
    for (const [id, item] of this.entries) if (item.expires <= this.now()) this.entries.delete(id);
    this.entries.delete(key);
    this.entries.set(key, { value: structuredClone(value), expires: this.now() + ttlSeconds * 1000 });
    if (this.entries.size > this.limit) this.entries.delete(this.entries.keys().next().value!);
  }

  async withLock<T>(key: string, work: () => Promise<T>): Promise<T> {
    // Serialize in arrival order, including distinct messages from the same phone.
    const prior = this.locks.get(key) ?? Promise.resolve();
    const pending = prior.catch(() => undefined).then(work);
    this.locks.set(key, pending);
    try { return await pending; } finally { if (this.locks.get(key) === pending) this.locks.delete(key); }
  }
}

export class RedisAssistantStore implements AssistantStore {
  constructor(private readonly url: string, private readonly token: string) {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) throw new Error("Invalid assistant storage configuration");
  }

  private async command(command: (string | number)[]): Promise<unknown> {
    try {
      const response = await fetch(this.url, {
        method: "POST", headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
        body: JSON.stringify(command), cache: "no-store", signal: AbortSignal.timeout(3000),
      });
      const payload = record(await response.json());
      if (!response.ok || payload.error || !("result" in payload)) throw new Error();
      return payload.result;
    } catch { throw new Error("Assistant storage unavailable"); }
  }

  async get<T>(key: string): Promise<T | null> {
    const value = await this.command(["GET", key]);
    if (value === null) return null;
    if (typeof value !== "string") throw new Error("Invalid assistant storage response");
    return JSON.parse(value) as T;
  }

  async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
    if (await this.command(["SET", key, JSON.stringify(value), "EX", ttlSeconds]) !== "OK") throw new Error("Assistant storage unavailable");
  }

  async withLock<T>(key: string, work: () => Promise<T>): Promise<T> {
    const lock = `${key}:lock`;
    const token = randomUUID();
    // Longer than the route's 60s lifetime; concurrent requests return 503 for retry.
    if (await this.command(["SET", lock, token, "NX", "EX", 120]) !== "OK") throw new Error("Conversation busy");
    try { return await work(); } finally {
      await this.command(["EVAL", "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end", 1, lock, token]);
    }
  }
}

const memoryStore = new MemoryAssistantStore();
let sharedStore: RedisAssistantStore | undefined;
let memoryFallbackWarningShown = false;
export function getAssistantStore(): AssistantStore {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url || token) {
    // Never silently fall back to isolated memory when shared storage fails.
    if (!url || !token) throw new Error("Incomplete assistant storage configuration");
    return sharedStore ??= new RedisAssistantStore(url, token);
  }
  if (process.env.NODE_ENV === "production") {
    console.error("[whatsapp] Redis assistant storage is required in production");
    throw new Error("Assistant Redis storage is required in production");
  }
  if (!memoryFallbackWarningShown) {
    memoryFallbackWarningShown = true;
    console.warn("[whatsapp] Using in-memory assistant storage; configure Upstash Redis for production persistence");
  }
  return memoryStore;
}
