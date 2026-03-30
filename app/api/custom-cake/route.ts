import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// ==============================
// Configuration
// ==============================
const TYPE_LABELS: Record<string, string> = {
  mariage: "Mariage & Pièce Montée",
  personnalise: "Design Personnalisé",
  glacier: "Gâteau Glacé",
}

// ==============================
// Types
// ==============================
interface CakeOrderData {
  name: string
  phone: string
  email: string
  address: string
  city: string
  eventDate: string
  eventType: string
  readableEventType: string
  guests: string
  flavor: string
  totalPrice: string
  design: string
  cakeMessage: string
  notes: string
}

// ==============================
// Helpers
// ==============================
function escapeHtml(value: string = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function validateEnv() {
  const requiredEnvVars = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
  ]

  const missing = requiredEnvVars.filter((varName) => !process.env[varName])

  if (missing.length > 0) {
    throw new Error(
      `Variables d'environnement manquantes : ${missing.join(", ")}`
    )
  }
}

function buildWhatsappMessage(orderData: CakeOrderData) {
  return `Bonjour, je souhaite confirmer ma demande de gâteau personnalisé

Nom: ${orderData.name}
Téléphone: ${orderData.phone}
Email: ${orderData.email}
Ville: ${orderData.city || "-"}
Adresse: ${orderData.address || "-"}
Type: ${orderData.readableEventType}
Date événement: ${orderData.eventDate}
Invités: ${orderData.guests}
Saveur: ${orderData.flavor}
Prix estimé: ${orderData.totalPrice} MAD
Message sur gâteau: ${orderData.cakeMessage || "-"}

Design:
${orderData.design || "-"}

Notes:
${orderData.notes || "-"}`
}

function buildAdminHtml(orderData: CakeOrderData) {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color:#f4ead5; color:#333; margin:0; padding:0; }
    .container { max-width:600px; margin:20px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 4px 15px rgba(184, 149, 58, 0.15); border: 1px solid #eaddcf; }
    .header { background:#b8953a; color:#ffffff; padding:30px 20px; text-align:center; }
    .header h1 { margin:0; font-size:24px; font-weight:normal; letter-spacing:1px; font-family: Georgia, serif; }
    .header p { margin:5px 0 0 0; opacity:0.9; font-size:14px; }
    .content { padding:30px; }
    .price-box { background:#f4ead5; color:#b8953a; padding:15px; text-align:center; border-radius:8px; margin-bottom:25px; border:1px solid #b8953a; }
    .price-value { font-size:28px; font-weight:bold; display:block; }
    .section-title { color:#b8953a; border-bottom:1px solid #f4ead5; padding-bottom:5px; margin-top:20px; margin-bottom:15px; font-family: Georgia, serif; font-size:18px; }
    .row { display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px dashed #eee; padding-bottom:10px; gap:20px; }
    .label { font-weight:bold; color:#666; font-size:13px; text-transform:uppercase; }
    .value { font-weight:bold; color:#333; text-align:right; }
    .box-highlight { background:#fbf8f1; padding:15px; border-left:4px solid #b8953a; border-radius:4px; margin-top:10px; white-space:pre-wrap; }
    footer { font-size:11px; color:#888; padding:20px; text-align:center; background:#f9f9f9; border-top:1px solid #eee; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Nouvelle Commande</h1>
      <p>Les Pâtisseries Les Jumeaux</p>
    </div>

    <div class="content">
      <div class="price-box">
        <span style="font-size:12px; text-transform:uppercase; letter-spacing:1px;">Estimation Totale</span>
        <span class="price-value">${escapeHtml(orderData.totalPrice)} MAD</span>
        <span style="font-size:12px;">(${escapeHtml(orderData.readableEventType)})</span>
      </div>

      <div class="section-title">Client</div>
      <div class="row"><span class="label">Nom</span><span class="value">${escapeHtml(orderData.name)}</span></div>
      <div class="row"><span class="label">Téléphone</span><span class="value">${escapeHtml(orderData.phone)}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">${escapeHtml(orderData.email)}</span></div>
      <div class="row"><span class="label">Ville</span><span class="value">${escapeHtml(orderData.city || "-")}</span></div>
      <div class="row"><span class="label">Adresse</span><span class="value">${escapeHtml(orderData.address || "-")}</span></div>

      <div class="section-title">Événement & Gâteau</div>
      <div class="row"><span class="label">Type</span><span class="value">${escapeHtml(orderData.readableEventType)}</span></div>
      <div class="row"><span class="label">Date</span><span class="value">${escapeHtml(orderData.eventDate)}</span></div>
      <div class="row"><span class="label">Invités</span><span class="value">${escapeHtml(orderData.guests)} personnes</span></div>
      <div class="row"><span class="label">Saveur</span><span class="value">${escapeHtml(orderData.flavor)}</span></div>

      <div class="section-title">Personnalisation</div>
      <p class="label">Description du Design :</p>
      <div class="box-highlight">${escapeHtml(orderData.design)}</div>

      <p class="label" style="margin-top:15px;">Message sur le gâteau :</p>
      <div style="font-family: Georgia, serif; font-style: italic; color:#b8953a; font-size:18px;">
        "${escapeHtml(orderData.cakeMessage || "-")}"
      </div>

      <div class="section-title">Notes Complémentaires</div>
      <p style="font-size:14px; color:#555; white-space:pre-wrap;">${escapeHtml(orderData.notes || "-")}</p>
    </div>

    <footer>
      Cet email a été envoyé automatiquement depuis le site web.<br>
      Une image de référence peut être attachée à ce mail.
    </footer>
  </div>
</body>
</html>
`
}

function buildCustomerHtml(orderData: CakeOrderData) {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
</head>
<body style="margin:0;padding:0;background:#fff8ef;font-family:Arial,Helvetica,sans-serif;color:#2f2419;">
  <div style="max-width:700px;margin:0 auto;padding:24px;">
    <div style="background:#ffffff;border:1px solid #f3dfbf;border-radius:24px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#a16207,#f59e0b);padding:30px 24px;text-align:center;color:#fff;">
        <h1 style="margin:0;font-size:34px;font-weight:700;">Les Jumeaux</h1>
        <p style="margin:10px 0 0;font-size:15px;opacity:.95;">Merci pour votre demande de gâteau ✨</p>
      </div>

      <div style="padding:28px 24px;">
        <p style="margin:0 0 14px;font-size:16px;">
          Bonjour <strong>${escapeHtml(orderData.name)}</strong>,
        </p>

        <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#5b4630;">
          Nous avons bien reçu votre demande de gâteau personnalisé.
          Notre équipe vous contactera bientôt pour confirmer les détails via WhatsApp.
        </p>

        <div style="background:#fff7ed;border:1px solid #f6d8a8;border-radius:18px;padding:18px 20px;margin-bottom:22px;">
          <p style="margin:0 0 8px;font-size:13px;color:#8a5a12;text-transform:uppercase;letter-spacing:.08em;">Résumé de votre demande</p>
          <p style="margin:0;font-size:16px;color:#7c4a03;"><strong>Type :</strong> ${escapeHtml(orderData.readableEventType)}</p>
          <p style="margin:8px 0 0;font-size:16px;color:#7c4a03;"><strong>Date :</strong> ${escapeHtml(orderData.eventDate)}</p>
          <p style="margin:8px 0 0;font-size:16px;color:#7c4a03;"><strong>Prix estimé :</strong> ${escapeHtml(orderData.totalPrice)} MAD</p>
        </div>

        <div style="background:#fffbf5;border:1px solid #f2e4cc;border-radius:16px;padding:16px 18px;">
          <p style="margin:0 0 10px;font-size:14px;line-height:1.7;color:#6b5337;">
            <strong>Invités :</strong> ${escapeHtml(orderData.guests)}<br />
            <strong>Saveur :</strong> ${escapeHtml(orderData.flavor)}<br />
            <strong>Message sur le gâteau :</strong> ${escapeHtml(orderData.cakeMessage || "-")}<br />
            <strong>Ville :</strong> ${escapeHtml(orderData.city || "-")}<br />
            <strong>Adresse :</strong> ${escapeHtml(orderData.address || "-")}
          </p>
        </div>

        <p style="margin:22px 0 0;font-size:14px;line-height:1.7;color:#5b4630;">
          À très bientôt,<br />
          <strong>L’équipe Les Jumeaux</strong>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
`
}

export async function POST(req: Request) {
  try {
    validateEnv()

    const formData = await req.formData()

    const extractField = (fieldName: string): string => {
      const value = formData.get(fieldName)
      return value ? value.toString().trim() : "Non fourni"
    }

    const rawEventType = extractField("eventType")

    const orderData: CakeOrderData = {
      name: extractField("name"),
      phone: extractField("phone"),
      email: extractField("email"),
      address: extractField("address"),
      city: extractField("city"),
      eventDate: extractField("eventDate"),
      eventType: rawEventType,
      readableEventType: TYPE_LABELS[rawEventType] || rawEventType,
      guests: extractField("guests"),
      flavor: extractField("flavor"),
      totalPrice: extractField("totalPrice"),
      design: extractField("design"),
      cakeMessage: extractField("cakeMessage"),
      notes: extractField("notes"),
    }

    const smtpHost = process.env.SMTP_HOST!
    const smtpPort = Number(process.env.SMTP_PORT || 465)
    const smtpUser = process.env.SMTP_USER!
    const smtpPass = process.env.SMTP_PASS!
    const mailFrom = process.env.MAIL_FROM || smtpUser
    const mailTo = process.env.MAIL_TO || smtpUser

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.verify()

    const attachments: {
      filename: string
      content: Buffer
      contentType?: string
    }[] = []

    const file = formData.get("referenceImage") as File | null

    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type,
      })
    }

    const adminHtml = buildAdminHtml(orderData)
    const customerHtml = buildCustomerHtml(orderData)

    const textContent = `
NOUVELLE COMMANDE - LES JUMEAUX

CLIENT
Nom: ${orderData.name}
Tél: ${orderData.phone}
Email: ${orderData.email}
Ville: ${orderData.city}
Adresse: ${orderData.address}

COMMANDE
Prix Estimé: ${orderData.totalPrice} MAD
Type: ${orderData.readableEventType}
Date: ${orderData.eventDate}
Invités: ${orderData.guests}
Saveur: ${orderData.flavor}

DESIGN
${orderData.design}

MESSAGE SUR GÂTEAU
"${orderData.cakeMessage}"

NOTES
${orderData.notes}
`

    await Promise.all([
      transporter.sendMail({
        from: mailFrom,
        to: mailTo,
        subject: `🍰 Commande (${orderData.readableEventType}) - ${orderData.eventDate}`,
        html: adminHtml,
        text: textContent,
        replyTo: orderData.email !== "Non fourni" ? orderData.email : undefined,
        attachments,
      }),
      orderData.email !== "Non fourni"
        ? transporter.sendMail({
            from: mailFrom,
            to: orderData.email,
            subject: `Confirmation de votre demande - Les Jumeaux`,
            html: customerHtml,
          })
        : Promise.resolve(),
    ])

    const whatsappNumber = process.env.WHATSAPP_NUMBER
    const whatsappUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          buildWhatsappMessage(orderData)
        )}`
      : null

    return NextResponse.json({
      success: true,
      message: "Demande envoyée avec succès",
      whatsappUrl,
    })
  } catch (error) {
    console.error("EMAIL ERROR:", error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Erreur interne",
      },
      { status: 500 }
    )
  }
}