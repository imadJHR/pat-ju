import { NextResponse } from "next/server"
import { z } from "zod"
import { findUserByEmail, verifyPassword } from "@/lib/user-store"
import { toAuthUser, setSessionCookie } from "@/lib/auth"

const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Email ou mot de passe invalide" },
        { status: 400 }
      )
    }

    const user = await findUserByEmail(parsed.data.email)
    if (!user || !(await verifyPassword(user, parsed.data.password))) {
      return NextResponse.json(
        { error: "Email ou mot de passe invalide" },
        { status: 401 }
      )
    }

    await setSessionCookie(toAuthUser(user))

    return NextResponse.json({
      success: true,
      user: toAuthUser(user),
      needsVerification: !user.verified,
    })
  } catch (err) {
    console.error("LOGIN_ERROR:", err)
    return NextResponse.json(
      { error: "Erreur de connexion" },
      { status: 500 }
    )
  }
}
