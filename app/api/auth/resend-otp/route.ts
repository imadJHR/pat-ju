import { NextResponse } from "next/server"
import { z } from "zod"
import { findUserByEmail, saveOtp, RateLimitError } from "@/lib/user-store"
import { sendOtpEmail } from "@/lib/mailer"

const schema = z.object({
  email: z.string().email(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 })
    }

    const user = await findUserByEmail(parsed.data.email)
    if (!user) {
      // Do not leak account existence
      return NextResponse.json({ success: true })
    }

    let generatedCode: string | null = null
    try {
      const { code } = await saveOtp(parsed.data.email)
      generatedCode = code
    } catch (e) {
      if (e instanceof RateLimitError) {
        return NextResponse.json({ error: e.message, wait: e.wait }, { status: 429 })
      }
      console.error("RESEND_OTP_ERROR:", e)
      return NextResponse.json(
        { error: "Envoi impossible pour le moment" },
        { status: 500 }
      )
    }

    if (generatedCode && user) {
      sendOtpEmail(parsed.data.email, generatedCode, user.firstName).catch((e) => {
        console.error("RESEND_OTP_MAIL_ERROR:", e)
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("RESEND_OTP_ERROR:", err)
    return NextResponse.json({ error: "Erreur" }, { status: 500 })
  }
}
