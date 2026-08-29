import { cookies } from "next/headers"
import { SignJWT, jwtVerify } from "jose"

const COOKIE_NAME = "lj_auth"
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30 // 30 days

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "AUTH_SECRET environment variable is required in production (min 16 chars)"
      )
    }
    // Dev-only fallback so local `next dev` works without setup.
    return new TextEncoder().encode("dev-insecure-secret-change-me-in-production")
  }
  return new TextEncoder().encode(secret)
}

export interface AuthUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  verified: boolean
}

export function toAuthUser(row: {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  verified: boolean
}): AuthUser {
  return {
    id: row.id,
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    phone: row.phone,
    verified: row.verified,
  }
}

export async function signSession(user: AuthUser): Promise<string> {
  return await new SignJWT({
    sub: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    verified: user.verified,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecret())
}

export async function verifySession(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret())
    if (!payload.sub) return null
    return {
      id: payload.sub as string,
      email: (payload.email as string) || "",
      firstName: (payload.firstName as string) || "",
      lastName: (payload.lastName as string) || "",
      phone: (payload.phone as string) || "",
      verified: Boolean(payload.verified),
    }
  } catch {
    return null
  }
}

export async function getSessionUser(): Promise<AuthUser | null> {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value
  if (!token) return null
  return verifySession(token)
}

export async function setSessionCookie(user: AuthUser): Promise<void> {
  const token = await signSession(user)
  const store = await cookies()
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  })
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}

export const AUTH_COOKIE_NAME = COOKIE_NAME
