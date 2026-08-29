import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

export interface StoredUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passwordHash: string;
  verified: boolean;
  createdAt: string;
  otp: string | null;
  otpExpires: string | null;
  otpAttempts: number;
  lastOtpSent: string | null;
}

let cache: StoredUser[] | null = null;
let mutex: Promise<unknown> = Promise.resolve();

async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = mutex.then(fn, fn);
  mutex = run.then(() => undefined, () => undefined);
  return run;
}

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true }).catch(() => {});
  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.writeFile(USERS_FILE, "[]", "utf8");
  }
}

export async function readUsers(): Promise<StoredUser[]> {
  if (cache) return cache;
  await ensureFile();
  const raw = await fs.readFile(USERS_FILE, "utf8").catch(() => "[]");
  try {
    cache = JSON.parse(raw);
    if (!Array.isArray(cache)) cache = [];
  } catch {
    cache = [];
  }
  return cache;
}

export async function writeUsers(users: StoredUser[]): Promise<void> {
  await withLock(async () => {
    await ensureFile();
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
    cache = users;
  });
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const users = await readUsers();
  const e = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === e);
}

export async function findUserById(id: string): Promise<StoredUser | undefined> {
  const users = await readUsers();
  return users.find((u) => u.id === id);
}

export class RateLimitError extends Error {
  readonly wait?: number;

  constructor(message = "Trop de tentatives, réessayez plus tard", wait?: number) {
    super(message);
    this.name = "RateLimitError";
    this.wait = wait;
  }
}

export async function createUser({
  firstName,
  lastName,
  email,
  phone,
  password,
}: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<StoredUser> {
  const users = await readUsers();
  const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  const passwordHash = await bcrypt.hash(password, 10);
  const user: StoredUser = {
    id,
    firstName,
    lastName,
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    passwordHash,
    verified: false,
    createdAt: new Date().toISOString(),
    otp: null,
    otpExpires: null,
    otpAttempts: 0,
    lastOtpSent: null,
  };
  users.push(user);
  await writeUsers(users);
  return user;
}

export async function verifyPassword(user: StoredUser, password: string): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash);
}

export async function saveOtp(email: string): Promise<{ code: string }> {
  const users = await readUsers();
  const idx = users.findIndex((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (idx === -1) throw new Error("Utilisateur introuvable");

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expires = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  users[idx] = { ...users[idx], otp: code, otpExpires: expires, otpAttempts: 0, lastOtpSent: new Date().toISOString() };
  await writeUsers(users);
  return { code };
}

export async function consumeOtp(email: string, code: string): Promise<StoredUser> {
  const users = await readUsers();
  const idx = users.findIndex((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (idx === -1) throw new Error("Utilisateur introuvable");

  const user = users[idx];
  if (!user.otp || !user.otpExpires) throw new Error("Aucun OTP en cours");
  if (new Date(user.otpExpires).getTime() < Date.now()) throw new Error("OTP expiré");
  if (user.otpAttempts >= 5) throw new Error("Trop de tentatives OTP");
  if (user.otp !== code.trim()) {
    users[idx] = { ...user, otpAttempts: user.otpAttempts + 1 };
    await writeUsers(users);
    throw new Error("Code OTP invalide");
  }

  const hash = await bcrypt.hash(code.trim(), 10);
  const updated: StoredUser = { ...user, passwordHash: hash, otp: null, otpExpires: null, otpAttempts: 0, verified: true };
  users[idx] = updated;
  await writeUsers(users);
  return updated;
}
