import { NextResponse } from "next/server"
import { z } from "zod"
import { consumeOtp } from "@/lib/user-store"
import { toAuthUser, setSessionCookie } from "@/lib/auth"

const schema = z.object({
  email: z.string().email(),
  code: z.string().length(6, "Code à 6 chiffres"),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Code invalide" },
        { status: 400 }
      )
    }

    let user
    try {
      user = await consumeOtp(parsed.data.email, parsed.data.code)
    } catch (e) {
      return NextResponse.json(
        { error: e instanceof Error ? e.message : "Code invalide" },
        { status: 400 }
      )
    }

    await setSessionCookie(toAuthUser(user))

    return NextResponse.json({ success: true, user: toAuthUser(user) })
  } catch (err) {
    console.error("VERIFY_OTP_ERROR:", err)
    return NextResponse.json(
      { error: "Erreur de vérification" },
      { status: 500 }
    )
  }
}
