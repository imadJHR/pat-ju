import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// ==============================
// Types
// ==============================
interface CakeOrderData {
  name: string
  phone: string
  email: string
  eventDate: string
  eventType: string
  guests: string
  flavor: string
  budget: string
  design: string
  cakeMessage: string
  notes: string
}

// ==============================
// Env validation
// ==============================
function validateEnv() {
  const requiredEnvVars = [
    "EMAIL_HOST",
    "EMAIL_PORT",
    "EMAIL_USER",
    "EMAIL_PASS",
    "RECEIVE_EMAIL",
  ]

  const missing = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  )

  if (missing.length > 0) {
    throw new Error(
      `Variables d'environnement manquantes : ${missing.join(", ")}`
    )
  }
}

// ==============================
// POST handler
// ==============================
export async function POST(req: Request) {
  try {
    validateEnv()

    const formData = await req.formData()

    const extractField = (fieldName: string): string => {
      const value = formData.get(fieldName)
      return value ? value.toString().trim() : "Non fourni"
    }

    const orderData: CakeOrderData = {
      name: extractField("name"),
      phone: extractField("phone"),
      email: extractField("email"),
      eventDate: extractField("eventDate"),
      eventType: extractField("eventType"),
      guests: extractField("guests"),
      flavor: extractField("flavor"),
      budget: extractField("budget"),
      design: extractField("design"),
      cakeMessage: extractField("cakeMessage"),
      notes: extractField("notes"),
    }

    // ==============================
    // Nodemailer config
    // ==============================
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST!,
      port: parseInt(process.env.EMAIL_PORT!, 10),
      secure: process.env.EMAIL_PORT === "465",
      auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    })

    // ==============================
    // Attachment (image optionnelle)
    // ==============================
    const attachments = []

    const file = formData.get("referenceImage") as File | null
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type,
      })
    }

    // ==============================
    // Email HTML
    // ==============================
    const htmlContent = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body { font-family: Arial, sans-serif; background:#f4f4f4; color:#333; }
    .container { max-width:600px; margin:0 auto; background:#ffffff; }
    .header { background:#d4b05d; color:white; padding:20px; }
    .content { padding:20px; }
    .label { font-weight:bold; color:#b8942c; }
    .section { margin-bottom:15px; }
    .highlight { background:#fff3cd; padding:15px; border-left:4px solid #d4b05d; }
    footer { font-size:12px; color:#777; padding:15px; text-align:center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>🎂 Nouvelle demande de gâteau personnalisé</h2>
      <p>Les Pâtisseries Les Jumeaux</p>
    </div>

    <div class="content">
      <p><b>Nom :</b> ${orderData.name}</p>
      <p><b>Téléphone :</b> ${orderData.phone}</p>
      <p><b>Email :</b> ${orderData.email}</p>

      <p><b>Date :</b> ${orderData.eventDate}</p>
      <p><b>Type :</b> ${orderData.eventType}</p>
      <p><b>Personnes :</b> ${orderData.guests}</p>

      <p><b>Saveur :</b> ${orderData.flavor}</p>
      <p><b>Budget :</b> ${orderData.budget} MAD</p>

      <div class="highlight">
        <h3>🎨 Design</h3>
        <p>${orderData.design}</p>
      </div>

      <h3>✏️ Message</h3>
      <p>${orderData.cakeMessage}</p>

      <h3>📝 Notes</h3>
      <p>${orderData.notes}</p>
    </div>

    <footer>
      Email envoyé automatiquement depuis le site Les Jumeaux
    </footer>
  </div>
</body>
</html>
`

    const textContent = `
Nouvelle commande gâteau

Nom: ${orderData.name}
Téléphone: ${orderData.phone}
Email: ${orderData.email}

Date: ${orderData.eventDate}
Type: ${orderData.eventType}
Personnes: ${orderData.guests}

Saveur: ${orderData.flavor}
Budget: ${orderData.budget} MAD

Design:
${orderData.design}

Message:
${orderData.cakeMessage}

Notes:
${orderData.notes}
`

    // ==============================
    // Send email
    // ==============================
    await transporter.sendMail({
      from: `"Les Jumeaux - Commandes" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL!,
      subject: `🎂 Nouvelle commande – ${orderData.eventDate}`,
      html: htmlContent,
      text: textContent,
      replyTo:
        orderData.email !== "Non fourni" ? orderData.email : undefined,
      attachments,
    })

    return NextResponse.json({
      success: true,
      message: "Demande envoyée avec succès",
    })
  } catch (error) {
    console.error("EMAIL ERROR:", error)

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Erreur lors de l'envoi",
      },
      { status: 500 }
    )
  }
}
