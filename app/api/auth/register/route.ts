import { NextResponse } from "next/server"
import { z } from "zod"
import { createUser, findUserByEmail } from "@/lib/user-store"
import { saveOtp } from "@/lib/user-store"
import { sendOtpEmail } from "@/lib/mailer"
import { toAuthUser, setSessionCookie } from "@/lib/auth"

const schema = z.object({
  firstName: z.string().min(1, "Prénom requis").max(60),
  lastName: z.string().min(1, "Nom requis").max(60),
  email: z.string().email("Email invalide"),
  phone: z.string().regex(/^0[5-7]\d{8}$/, "Format: 0612345678"),
  password: z.string().min(8, "Au moins 8 caractères").max(100),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Données invalides" },
        { status: 400 }
      )
    }

    const { firstName, lastName, email, phone, password } = parsed.data

    const existing = await findUserByEmail(email)
    if (existing) {
      return NextResponse.json(
        { error: "Un compte existe déjà avec cet email" },
        { status: 409 }
      )
    }

    const user = await createUser({ firstName, lastName, email, phone, password })

    let generatedCode: string | null = null
    try {
      const { code } = await saveOtp(email)
      generatedCode = code
    } catch (mailErr) {
      console.error("REGISTER_OTP_SAVE_ERROR:", mailErr)
    }

    // Fire-and-forget email: don't block the response, but log failures.
    if (generatedCode) {
      sendOtpEmail(email, generatedCode, firstName).catch((mailErr) => {
        console.error("REGISTER_OTP_MAIL_ERROR:", mailErr)
      })
    }

    // Log the user in immediately (unverified). They must verify before order.
    await setSessionCookie(toAuthUser(user))

    return NextResponse.json({
      success: true,
      user: toAuthUser(user),
      needsVerification: !user.verified,
    })
  } catch (err) {
    console.error("REGISTER_ERROR:", err)
    return NextResponse.json(
      { error: "Erreur lors de l'inscription" },
      { status: 500 }
    )
  }
}
