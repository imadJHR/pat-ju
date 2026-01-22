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
  eventDate: string
  eventType: string // ID brut (mariage, etc.)
  readableEventType: string // Libellé propre
  guests: string
  flavor: string
  totalPrice: string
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

    // Récupération et formatage des données
    const rawEventType = extractField("eventType")
    
    const orderData: CakeOrderData = {
      name: extractField("name"),
      phone: extractField("phone"),
      email: extractField("email"),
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

    // ==============================
    // Nodemailer config
    // ==============================
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST!,
      port: parseInt(process.env.EMAIL_PORT!, 10),
      secure: process.env.EMAIL_PORT === "465", // true pour 465, false pour les autres
      auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!,
      },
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
    // Email HTML (Design Or & Crème)
    // ==============================
    const htmlContent = `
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
    .row { display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px dashed #eee; padding-bottom:10px; }
    .label { font-weight:bold; color:#666; font-size:13px; text-transform:uppercase; }
    .value { font-weight:bold; color:#333; }
    .box-highlight { background:#fbf8f1; padding:15px; border-left:4px solid #b8953a; border-radius:4px; margin-top:10px; }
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
      
      <!-- Prix -->
      <div class="price-box">
        <span style="font-size:12px; text-transform:uppercase; letter-spacing:1px;">Estimation Totale</span>
        <span class="price-value">${orderData.totalPrice} MAD</span>
        <span style="font-size:12px;">(${orderData.readableEventType})</span>
      </div>

      <!-- Info Client -->
      <div class="section-title">Client</div>
      <div class="row">
        <span class="label">Nom</span>
        <span class="value">${orderData.name}</span>
      </div>
      <div class="row">
        <span class="label">Téléphone</span>
        <span class="value"><a href="tel:${orderData.phone}" style="color:#b8953a; text-decoration:none;">${orderData.phone}</a></span>
      </div>
      <div class="row">
        <span class="label">Email</span>
        <span class="value">${orderData.email}</span>
      </div>

      <!-- Info Événement -->
      <div class="section-title">Événement & Gâteau</div>
      <div class="row">
        <span class="label">Date</span>
        <span class="value">${orderData.eventDate}</span>
      </div>
      <div class="row">
        <span class="label">Invités</span>
        <span class="value">${orderData.guests} personnes</span>
      </div>
      <div class="row">
        <span class="label">Saveur</span>
        <span class="value">${orderData.flavor}</span>
      </div>

      <!-- Design -->
      <div class="section-title">Personnalisation</div>
      
      <p class="label">Description du Design :</p>
      <div class="box-highlight">
        ${orderData.design}
      </div>

      <p class="label" style="margin-top:15px;">Message sur le gâteau :</p>
      <div style="font-family: Georgia, serif; font-style: italic; color:#b8953a; font-size:18px;">
        "${orderData.cakeMessage}"
      </div>

      <!-- Notes -->
      <div class="section-title">Notes Complémentaires</div>
      <p style="font-size:14px; color:#555;">${orderData.notes}</p>

    </div>

    <footer>
      Cet email a été envoyé automatiquement depuis le site web.<br>
      Une image de référence peut être attachée à ce mail.
    </footer>
  </div>
</body>
</html>
`

    // ==============================
    // Version Texte Brut (Fallback)
    // ==============================
    const textContent = `
NOUVELLE COMMANDE - LES JUMEAUX

CLIENT
Nom: ${orderData.name}
Tél: ${orderData.phone}
Email: ${orderData.email}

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

    // ==============================
    // Envoi
    // ==============================
    await transporter.sendMail({
      from: `"Web Commandes" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL!,
      subject: `🍰 Commande (${orderData.readableEventType}) - ${orderData.eventDate}`,
      html: htmlContent,
      text: textContent,
      replyTo: orderData.email !== "Non fourni" ? orderData.email : undefined,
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
        error: error instanceof Error ? error.message : "Erreur interne",
      },
      { status: 500 }
    )
  }
}