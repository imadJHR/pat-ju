import { NextResponse } from "next/server"
import { NextRequest } from "next/server"
import nodemailer from "nodemailer"
import { getAuth, clerkClient } from "@clerk/nextjs/server"
import { toAuthUser } from "@/lib/clerk-user"

type Translatable = { fr?: string; en?: string; ar?: string }

interface CartItem {
  id: string
  name: string | Translatable
  image?: string
  price: number
  quantity: number
  unit: "kg" | "piece"
}

interface CustomerData {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  notes?: string
}

interface CheckoutPayload {
  orderId: string
  customer: CustomerData
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  paymentMethod: "cod"
}

function getSafeProductName(item: CartItem): string {
  if (typeof item.name === "object") {
    return item.name.fr || item.name.en || item.name.ar || "Produit"
  }
  return item.name || "Produit"
}

function escapeHtml(value: string = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

function buildAdminEmailTemplate(data: CheckoutPayload) {
  const { orderId, customer, items, subtotal, shipping, total } = data

  const itemsRows = items
    .map((item) => {
      const name = escapeHtml(getSafeProductName(item))
      const quantity = item.quantity
      const unit = item.unit === "piece" ? "pcs" : "kg"
      const price = Number(item.price || 0)
      const lineTotal = price * quantity

      return `
        <tr>
          <td style="padding:14px;border-bottom:1px solid #f3e5cf;color:#3b2f1e;font-weight:600;">${name}</td>
          <td style="padding:14px;border-bottom:1px solid #f3e5cf;color:#3b2f1e;text-align:center;">${quantity}</td>
          <td style="padding:14px;border-bottom:1px solid #f3e5cf;color:#3b2f1e;text-align:center;">${escapeHtml(unit)}</td>
          <td style="padding:14px;border-bottom:1px solid #f3e5cf;color:#3b2f1e;text-align:right;">${price.toFixed(0)} MAD</td>
          <td style="padding:14px;border-bottom:1px solid #f3e5cf;color:#b45309;text-align:right;font-weight:800;">${lineTotal.toFixed(0)} MAD</td>
        </tr>
      `
    })
    .join("")

  return `
  <!DOCTYPE html>
  <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Nouvelle commande ${escapeHtml(orderId)}</title>
    </head>
    <body style="margin:0;padding:0;background:#fff8ef;font-family:Arial,Helvetica,sans-serif;color:#2f2419;">
      <div style="max-width:780px;margin:0 auto;padding:24px;">
        <div style="background:linear-gradient(135deg,#92400e,#f59e0b);border-radius:28px 28px 0 0;padding:34px 28px;color:white;text-align:center;">
          <h1 style="margin:0;font-size:36px;line-height:1.2;font-weight:800;">Les Jumeaux</h1>
          <p style="margin:10px 0 0;font-size:15px;opacity:0.95;">Nouvelle commande reçue sur le site</p>
        </div>

        <div style="background:#ffffff;border:1px solid #f3dfbf;border-top:none;border-radius:0 0 28px 28px;padding:30px;">
          <div style="background:#fff7ed;border:1px solid #f6d8a8;border-radius:18px;padding:18px 20px;margin-bottom:24px;">
            <p style="margin:0 0 8px;font-size:13px;color:#8a5a12;text-transform:uppercase;letter-spacing:.08em;">Référence commande</p>
            <p style="margin:0;font-size:24px;font-weight:800;color:#7c4a03;">${escapeHtml(orderId)}</p>
          </div>

          <h2 style="margin:0 0 14px;font-size:21px;color:#7c4a03;">Informations client</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:26px;border-collapse:separate;border-spacing:0 10px;">
            <tr>
              <td style="width:190px;color:#8b6b3f;font-weight:700;">Nom complet</td>
              <td style="color:#2f2419;">${escapeHtml(customer.firstName)} ${escapeHtml(customer.lastName)}</td>
            </tr>
            <tr>
              <td style="color:#8b6b3f;font-weight:700;">Email</td>
              <td style="color:#2f2419;">${escapeHtml(customer.email)}</td>
            </tr>
            <tr>
              <td style="color:#8b6b3f;font-weight:700;">Téléphone</td>
              <td style="color:#2f2419;">${escapeHtml(customer.phone)}</td>
            </tr>
            <tr>
              <td style="color:#8b6b3f;font-weight:700;">Adresse de livraison</td>
              <td style="color:#2f2419;">
                ${escapeHtml(customer.address)}<br />
                ${escapeHtml(customer.city)} - ${escapeHtml(customer.postalCode)}<br />
                Maroc
              </td>
            </tr>
            <tr>
              <td style="color:#8b6b3f;font-weight:700;">Notes client</td>
              <td style="color:#2f2419;">${escapeHtml(customer.notes || "Aucune note")}</td>
            </tr>
          </table>

          <h2 style="margin:0 0 14px;font-size:21px;color:#7c4a03;">Détails de la commande</h2>
          <div style="border:1px solid #f1e4cf;border-radius:18px;overflow:hidden;margin-bottom:24px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:#fffdf9;">
              <thead>
                <tr style="background:#fff1db;">
                  <th style="padding:14px;text-align:left;color:#7c4a03;">Produit</th>
                  <th style="padding:14px;text-align:center;color:#7c4a03;">Qté</th>
                  <th style="padding:14px;text-align:center;color:#7c4a03;">Unité</th>
                  <th style="padding:14px;text-align:right;color:#7c4a03;">Prix unitaire</th>
                  <th style="padding:14px;text-align:right;color:#7c4a03;">Montant</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
              </tbody>
            </table>
          </div>

          <div style="background:#fffaf3;border:1px solid #f3dfbf;border-radius:18px;padding:20px 22px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:6px 0;color:#8b6b3f;">Sous-total</td>
                <td style="padding:6px 0;text-align:right;font-weight:700;color:#2f2419;">${subtotal.toFixed(0)} MAD</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#8b6b3f;">Frais de livraison</td>
                <td style="padding:6px 0;text-align:right;font-weight:700;color:#2f2419;">
                  ${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}
                </td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#8b6b3f;">Mode de paiement</td>
                <td style="padding:6px 0;text-align:right;font-weight:700;color:#2f2419;">Paiement à la livraison (COD)</td>
              </tr>
              <tr>
                <td colspan="2" style="padding:10px 0;">
                  <div style="height:1px;background:#ead7b9;"></div>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 0;font-size:18px;font-weight:800;color:#7c4a03;">Total à encaisser</td>
                <td style="padding:8px 0;text-align:right;font-size:24px;font-weight:800;color:#d97706;">${total.toFixed(0)} MAD</td>
              </tr>
            </table>
          </div>

          <p style="margin:24px 0 0;font-size:12px;color:#9a7a4a;text-align:center;">
            Notification automatique générée depuis le site Les Jumeaux.
          </p>
        </div>
      </div>
    </body>
  </html>
  `
}

function buildCustomerEmailTemplate(data: CheckoutPayload) {
  const { orderId, customer, items, shipping, total } = data

  const itemsList = items
    .map((item) => {
      const name = escapeHtml(getSafeProductName(item))
      const lineTotal = item.price * item.quantity
      const unit = item.unit === "piece" ? "pcs" : "kg"

      return `
        <tr>
          <td style="padding:10px 0;color:#2f2419;">${name}</td>
          <td style="padding:10px 0;text-align:center;color:#2f2419;">${item.quantity} ${escapeHtml(unit)}</td>
          <td style="padding:10px 0;text-align:right;color:#2f2419;font-weight:700;">${lineTotal.toFixed(0)} MAD</td>
        </tr>
      `
    })
    .join("")

  return `
  <!DOCTYPE html>
  <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Confirmation de commande ${escapeHtml(orderId)}</title>
    </head>
    <body style="margin:0;padding:0;background:#fff8ef;font-family:Arial,Helvetica,sans-serif;color:#2f2419;">
      <div style="max-width:700px;margin:0 auto;padding:24px;">
        <div style="background:#ffffff;border:1px solid #f3dfbf;border-radius:28px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#92400e,#f59e0b);padding:32px 24px;text-align:center;color:#fff;">
            <h1 style="margin:0;font-size:34px;font-weight:800;">Les Jumeaux</h1>
            <p style="margin:10px 0 0;font-size:15px;opacity:.95;">Merci pour votre commande ✨</p>
          </div>

          <div style="padding:30px 24px;">
            <p style="margin:0 0 14px;font-size:16px;">
              Bonjour <strong>${escapeHtml(customer.firstName)}</strong>,
            </p>

            <p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#5b4630;">
              Nous avons bien reçu votre commande et nous vous remercions pour votre confiance.
              Votre demande a été enregistrée avec succès et notre équipe vous contactera très bientôt via WhatsApp pour la confirmation finale.
            </p>

            <div style="background:#fff7ed;border:1px solid #f6d8a8;border-radius:18px;padding:18px 20px;margin-bottom:22px;">
              <p style="margin:0 0 8px;font-size:13px;color:#8a5a12;text-transform:uppercase;letter-spacing:.08em;">Référence de votre commande</p>
              <p style="margin:0;font-size:24px;font-weight:800;color:#7c4a03;">${escapeHtml(orderId)}</p>
            </div>

            <h2 style="margin:0 0 12px;font-size:20px;color:#7c4a03;">Résumé de votre panier</h2>
            <div style="border-top:1px solid #f1e4cf;border-bottom:1px solid #f1e4cf;padding:8px 0 4px;margin-bottom:18px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemsList}
              </table>
            </div>

            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:22px;">
              <tr>
                <td style="padding:6px 0;color:#8b6b3f;">Livraison</td>
                <td style="padding:6px 0;text-align:right;font-weight:700;color:#2f2419;">
                  ${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}
                </td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#8b6b3f;">Paiement</td>
                <td style="padding:6px 0;text-align:right;font-weight:700;color:#2f2419;">À la livraison</td>
              </tr>
              <tr>
                <td style="padding:10px 0;font-size:18px;font-weight:800;color:#7c4a03;">Total estimé</td>
                <td style="padding:10px 0;text-align:right;font-size:22px;font-weight:800;color:#d97706;">${total.toFixed(0)} MAD</td>
              </tr>
            </table>

            <div style="background:#fffbf5;border:1px solid #f2e4cc;border-radius:16px;padding:16px 18px;">
              <p style="margin:0;font-size:14px;line-height:1.7;color:#6b5337;">
                <strong>Adresse de livraison :</strong><br />
                ${escapeHtml(customer.address)}, ${escapeHtml(customer.city)} ${escapeHtml(customer.postalCode)}<br />
                Maroc
              </p>
            </div>

            <p style="margin:20px 0 0;font-size:14px;line-height:1.7;color:#5b4630;">
              Si vous avez une précision à ajouter, vous pouvez répondre directement à cet email ou continuer la confirmation sur WhatsApp.
            </p>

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

function buildWhatsappMessage(data: CheckoutPayload) {
  const { orderId, customer, items, shipping, total } = data

  const itemsText = items
    .map((item) => {
      const name = getSafeProductName(item)
      const unit = item.unit === "piece" ? "pcs" : "kg"
      return `- ${name}: ${item.quantity} ${unit} × ${item.price} MAD`
    })
    .join("\n")

  return `Bonjour, je viens de passer une commande sur Les Jumeaux.

Référence: ${orderId}
Nom: ${customer.firstName} ${customer.lastName}
Téléphone: ${customer.phone}
Email: ${customer.email}
Ville: ${customer.city}
Adresse: ${customer.address}
Code postal: ${customer.postalCode}

Produits:
${itemsText}

Livraison: ${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}
Total: ${total.toFixed(0)} MAD

Notes: ${customer.notes || "-"}

Merci.`
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutPayload

    const { orderId, customer, items, subtotal, shipping, total, paymentMethod } = body

    // Require an authenticated account to block fake orders.
    const { userId } = await getAuth(req)
    if (!userId) {
      return NextResponse.json(
        { error: "Connexion requise pour commander" },
        { status: 401 }
      )
    }
    const clerkUser = await (await clerkClient()).users.getUser(userId)
    // Clerk accounts are email-verified by the provider.
    const sessionUser = toAuthUser(clerkUser)

    if (!orderId || !customer || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Données de commande invalides" },
        { status: 400 }
      )
    }

    if (
      !customer.firstName ||
      !customer.lastName ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.postalCode
    ) {
      return NextResponse.json(
        { error: "Informations client incomplètes" },
        { status: 400 }
      )
    }

    if (paymentMethod !== "cod") {
      return NextResponse.json(
        { error: "Méthode de paiement non supportée" },
        { status: 400 }
      )
    }

    const smtpHost = process.env.SMTP_HOST
    const smtpPort = Number(process.env.SMTP_PORT || 465)
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS
    const mailFrom = process.env.MAIL_FROM || smtpUser
    const mailTo = process.env.MAIL_TO || smtpUser
    const whatsappNumber = process.env.WHATSAPP_NUMBER

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "Configuration email manquante sur le serveur" },
        { status: 500 }
      )
    }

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

    const payload: CheckoutPayload = {
      orderId,
      customer,
      items,
      subtotal,
      shipping,
      total,
      paymentMethod,
    }

    const adminHtml = buildAdminEmailTemplate(payload)
    const customerHtml = buildCustomerEmailTemplate(payload)

    await Promise.all([
      transporter.sendMail({
        from: mailFrom,
        to: mailTo,
        subject: `Nouvelle commande ${orderId} - Les Jumeaux`,
        html: adminHtml,
        replyTo: customer.email,
      }),
      transporter.sendMail({
        from: mailFrom,
        to: customer.email,
        subject: `Confirmation de votre commande ${orderId} - Les Jumeaux`,
        html: customerHtml,
      }),
    ])

    const whatsappUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildWhatsappMessage(payload))}`
      : null

    return NextResponse.json({
      success: true,
      message: "Commande envoyée avec succès",
      whatsappUrl,
    })
  } catch (error) {
    console.error("CHECKOUT_ORDER_ERROR:", error)

    return NextResponse.json(
      { error: "Erreur lors du traitement de la commande" },
      { status: 500 }
    )
  }
};