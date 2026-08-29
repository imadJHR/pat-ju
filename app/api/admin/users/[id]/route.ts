import { NextResponse } from "next/server";
import { findUserById, readUsers, writeUsers, saveOtp, consumeOtp } from "@/lib/user-store";

async function getId(context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return id;
}

function checkAuth() {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return NextResponse.json({ error: "Admin not configured" }, { status: 500 });
  return null;
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const err = checkAuth();
  if (err) return err;

  const provided = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  if (provided !== process.env.ADMIN_SECRET) return unauthorized();

  const id = await getId(context);
  const user = await findUserById(id);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { passwordHash, ...rest } = user;
  return NextResponse.json({ user: rest });
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const err = checkAuth();
  if (err) return err;

  const provided = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  if (provided !== process.env.ADMIN_SECRET) return unauthorized();

  const id = await getId(context);
  const user = await findUserById(id);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const body = await req.json();

    if (body.action === "reset_password") {
      const newPassword = body.newPassword;
      if (!newPassword || newPassword.length < 6) {
        return NextResponse.json({ error: "Mot de passe invalide" }, { status: 400 });
      }
      const bcrypt = (await import("bcryptjs"));
      const hash = await bcrypt.hash(newPassword, 10);
      const users = await readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
      users[idx] = { ...users[idx], passwordHash: hash };
      await writeUsers(users);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "resend_otp") {
      const result = await saveOtp(user.email);
      return NextResponse.json({ ok: true, code: result.code });
    }

    if (body.action === "verify_otp") {
      const code = body.code;
      if (!code) return NextResponse.json({ error: "Code requis" }, { status: 400 });
      const updated = await consumeOtp(user.email, code);
      const { passwordHash: _ph, ...rest } = updated;
      return NextResponse.json({ ok: true, user: rest });
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.firstName === "string") updates.firstName = body.firstName.trim();
    if (typeof body.lastName === "string") updates.lastName = body.lastName.trim();
    if (typeof body.email === "string") updates.email = body.email.trim();
    if (typeof body.phone === "string") updates.phone = body.phone.trim();
    if (typeof body.verified === "boolean") updates.verified = body.verified;

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "Aucune modification" }, { status: 400 });
    }

    const users = await readUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
    users[idx] = { ...users[idx], ...updates };
    await writeUsers(users);

    const { passwordHash: _ph2, ...rest } = users[idx];
    return NextResponse.json({ user: rest });
  } catch (e: unknown) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Erreur" },
      { status: 400 }
    );
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const err = checkAuth();
  if (err) return err;

  const provided = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  if (provided !== process.env.ADMIN_SECRET) return unauthorized();

  const id = await getId(context);
  const users = await readUsers();
  const filtered = users.filter((u) => u.id !== id);
  if (filtered.length === users.length) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await writeUsers(filtered);
  return NextResponse.json({ ok: true });
}
