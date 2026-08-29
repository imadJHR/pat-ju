import nodemailer from "nodemailer"
import type { Transporter } from "nodemailer"

function getSmtpConfig() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) return null

  const port = Number(process.env.SMTP_PORT || 465)

  return {
    host,
    port,
    secure: port === 465,
    connectionTimeout: 8000,
    socketTimeout: 10000,
    auth: { user, pass },
  }
}

export function createTransporter(): Transporter | null {
  const cfg = getSmtpConfig()
  if (!cfg) return null
  return nodemailer.createTransport(cfg)
}

export function getFrom(): string {
  return process.env.MAIL_FROM || process.env.SMTP_USER || ""
}

function escapeHtml(value: string = ""): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

export async function sendOtpEmail(
  email: string,
  code: string,
  firstName = ""
): Promise<void> {
  const transporter = createTransporter()
  if (!transporter) throw new Error("SMTP non configuré")

  const safeFirstName = escapeHtml(firstName)
  const safeCode = escapeHtml(code)

  const html = `
  <!DOCTYPE html>
  <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Code de vérification - Les Jumeaux</title>
    </head>
    <body style="margin:0;padding:0;background:#fff8ef;font-family:Arial,Helvetica,sans-serif;color:#2f2419;">
      <div style="max-width:520px;margin:0 auto;padding:24px;">
        <div style="background:#ffffff;border:1px solid #f3dfbf;border-radius:24px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#a16207,#f59e0b);padding:30px 24px;text-align:center;color:#fff;">
            <h1 style="margin:0;font-size:30px;font-weight:700;">Les Jumeaux</h1>
            <p style="margin:10px 0 0;font-size:15px;opacity:.95;">Vérification de votre compte</p>
          </div>
          <div style="padding:30px 24px;text-align:center;">
            <p style="margin:0 0 8px;font-size:16px;">
              Bonjour <strong>${safeFirstName || "cher client"}</strong>,
            </p>
            <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:#5b4630;">
              Saisissez le code à 6 chiffres ci-dessous pour vérifier votre adresse email et finaliser votre commande.
            </p>
            <div style="display:inline-block;background:#fff7ed;border:1px solid #f6d8a8;border-radius:16px;padding:18px 28px;letter-spacing:8px;font-size:32px;font-weight:800;color:#b45309;font-family:'Courier New',monospace;">
              ${safeCode}
            </div>
            <p style="margin:24px 0 0;font-size:13px;color:#9a7a4a;">
              Ce code expire dans 10 minutes. Si vous n'avez pas demandé cette vérification, vous pouvez ignorer cet email.
            </p>
          </div>
        </div>
      </div>
    </body>
  </html>`

  await transporter.sendMail({
    from: getFrom(),
    to: email,
    subject: "Votre code de vérification - Les Jumeaux",
    html,
  })
}
