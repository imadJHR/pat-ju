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
    const attachments: nodemailer.Attachment[] = []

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
      <div class="section">
        <p><span class="label">Nom :</span> ${orderData.name}</p>
        <p><span class="label">Téléphone :</span> ${orderData.phone}</p>
        <p><span class="label">Email :</span> ${orderData.email}</p>
      </div>

      <div class="section">
        <p><span class="label">Date événement :</span> ${orderData.eventDate}</p>
        <p><span class="label">Type :</span> ${orderData.eventType}</p>
        <p><span class="label">Personnes :</span> ${orderData.guests}</p>
      </div>

      <div class="section">
        <p><span class="label">Saveur :</span> ${orderData.flavor}</p>
        <p><span class="label">Budget :</span> ${orderData.budget} MAD</p>
      </div>

      <div class="highlight">
        <h3>🎨 Design souhaité</h3>
        <p>${orderData.design}</p>
      </div>

      <div class="section">
        <h3>✏️ Message sur le gâteau</h3>
        <p>${orderData.cakeMessage}</p>
      </div>

      <div class="section">
        <h3>📝 Notes</h3>
        <p>${orderData.notes}</p>
      </div>
    </div>

    <footer>
      Email envoyé automatiquement depuis le site Les Jumeaux
    </footer>
  </div>
</body>
</html>
`

    const textContent = `
Nouvelle demande de gâteau - Les Jumeaux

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
    // Send main email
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

    // ==============================
    // Confirmation client
    // ==============================
    if (orderData.email !== "Non fourni") {
      await transporter.sendMail({
        from: `"Les Jumeaux" <${process.env.EMAIL_USER}>`,
        to: orderData.email,
        subject: "📬 Confirmation de votre demande",
        html: `
          <p>Bonjour ${orderData.name},</p>
          <p>Nous avons bien reçu votre demande de gâteau pour le <b>${orderData.eventDate}</b>.</p>
          <p>Notre équipe vous contactera très prochainement.</p>
          <p>Merci pour votre confiance,<br/>Les Pâtisseries Les Jumeaux</p>
        `,
      })
    }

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
