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
          <td style="padding:18px 0;border-bottom:1px solid #dfc08f;color:#34231a;font-size:14px;line-height:1.6;">
            <strong style="font-size:15px;">${name}</strong><br />
            <span style="color:#735c4d;">${quantity} ${escapeHtml(unit)} × ${price.toFixed(0)} MAD</span>
          </td>
          <td align="right" style="padding:18px 0 18px 20px;border-bottom:1px solid #dfc08f;color:#34231a;font-size:15px;font-weight:700;white-space:nowrap;">${lineTotal.toFixed(0)} MAD</td>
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
    <body style="margin:0;padding:0;background:#f7f0e6;font-family:Arial,Helvetica,sans-serif;color:#34231a;">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Nouvelle commande ${escapeHtml(orderId)} — ${total.toFixed(0)} MAD à encaisser à la livraison.</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#f7f0e6;">
        <tr><td align="center" style="padding:24px 12px;">
          <table role="presentation" width="720" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:720px;background:#fffaf2;border:1px solid #b9812f;border-collapse:collapse;">
            <tr>
              <td style="padding:20px 28px;border-bottom:1px solid #b9812f;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                  <td style="font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#34231a;">Pâtisserie Les Jumeaux</td>
                  <td align="right" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#95672c;">Commande web</td>
                </tr></table>
              </td>
            </tr>
            <tr><td style="padding:38px 28px;background:#34231a;color:#fffaf2;">
              <p style="margin:0 0 12px;color:#efd49b;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px;">Nouvelle commande reçue</p>
              <h1 style="margin:0;font-size:34px;line-height:1.05;font-weight:800;text-transform:uppercase;letter-spacing:-1px;">Commande à traiter</h1>
              <p style="margin:20px 0 0;color:#e1cbb9;font-size:14px;line-height:1.7;">Référence <strong style="color:#fffaf2;">${escapeHtml(orderId)}</strong></p>
            </td></tr>
            <tr><td style="padding:0 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-bottom:1px solid #b9812f;">
                <tr>
                  <td width="33.33%" style="padding:22px 8px 22px 0;vertical-align:top;"><span style="display:block;color:#95672c;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;">Total à encaisser</span><strong style="display:block;margin-top:8px;font-size:20px;">${total.toFixed(0)} MAD</strong></td>
                  <td width="33.33%" style="padding:22px 8px;border-left:1px solid #dfc08f;vertical-align:top;"><span style="display:block;color:#95672c;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;">Paiement</span><strong style="display:block;margin-top:8px;font-size:13px;line-height:1.5;">À la livraison</strong></td>
                  <td width="33.33%" style="padding:22px 0 22px 16px;border-left:1px solid #dfc08f;vertical-align:top;"><span style="display:block;color:#95672c;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;">Livraison</span><strong style="display:block;margin-top:8px;font-size:13px;line-height:1.5;">${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}</strong></td>
                </tr>
              </table>
            </td></tr>
            <tr><td style="padding:34px 28px 10px;">
              <p style="margin:0 0 6px;color:#95672c;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">01 · Client</p>
              <h2 style="margin:0 0 20px;font-size:24px;line-height:1.2;text-transform:uppercase;letter-spacing:-.5px;">Informations de livraison</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            <tr>
              <td style="width:36%;padding:9px 12px 9px 0;border-bottom:1px solid #ead8bc;color:#735c4d;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;">Nom complet</td>
              <td style="padding:9px 0;border-bottom:1px solid #ead8bc;color:#34231a;font-size:14px;">${escapeHtml(customer.firstName)} ${escapeHtml(customer.lastName)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;border-bottom:1px solid #ead8bc;color:#735c4d;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;">Email</td>
              <td style="padding:9px 0;border-bottom:1px solid #ead8bc;color:#34231a;font-size:14px;word-break:break-all;">${escapeHtml(customer.email)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;border-bottom:1px solid #ead8bc;color:#735c4d;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;">Téléphone</td>
              <td style="padding:9px 0;border-bottom:1px solid #ead8bc;color:#34231a;font-size:14px;">${escapeHtml(customer.phone)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;border-bottom:1px solid #ead8bc;color:#735c4d;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;vertical-align:top;">Adresse</td>
              <td style="padding:9px 0;border-bottom:1px solid #ead8bc;color:#34231a;font-size:14px;line-height:1.6;">
                ${escapeHtml(customer.address)}<br />
                ${escapeHtml(customer.city)} - ${escapeHtml(customer.postalCode)}<br />
                Maroc
              </td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#735c4d;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;vertical-align:top;">Notes</td>
              <td style="padding:9px 0;color:#34231a;font-size:14px;line-height:1.6;">${escapeHtml(customer.notes || "Aucune note")}</td>
            </tr>
              </table>
            </td></tr>
            <tr><td style="padding:28px;">
              <p style="margin:0 0 6px;color:#95672c;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">02 · Commande</p>
              <h2 style="margin:0 0 12px;font-size:24px;line-height:1.2;text-transform:uppercase;letter-spacing:-.5px;">Produits commandés</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${itemsRows}</table>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;border:1px solid #b9812f;border-collapse:collapse;background:#f8eee2;">
              <tr>
                <td style="padding:16px 18px 7px;color:#735c4d;font-size:13px;">Sous-total</td>
                <td align="right" style="padding:16px 18px 7px;color:#34231a;font-size:14px;font-weight:700;">${subtotal.toFixed(0)} MAD</td>
              </tr>
              <tr>
                <td style="padding:7px 18px 16px;color:#735c4d;font-size:13px;">Livraison</td>
                <td align="right" style="padding:7px 18px 16px;color:#34231a;font-size:14px;font-weight:700;">${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}</td>
              </tr>
              <tr style="background:#34231a;">
                <td style="padding:18px;color:#fffaf2;font-size:16px;font-weight:800;text-transform:uppercase;">Total à encaisser</td>
                <td align="right" style="padding:18px;color:#efd49b;font-size:22px;font-weight:800;white-space:nowrap;">${total.toFixed(0)} MAD</td>
              </tr>
              </table>
            </td></tr>
            <tr><td style="padding:22px 28px;border-top:1px solid #b9812f;background:#f8eee2;color:#735c4d;font-size:11px;line-height:1.6;text-align:center;">Notification automatique de Pâtisserie Les Jumeaux. Répondez à cet email pour contacter directement le client.</td></tr>
          </table>
        </td></tr>
      </table>
    </body>
  </html>
  `
}

function buildCustomerEmailTemplate(data: CheckoutPayload) {
  const { orderId, customer, items, subtotal, shipping, total } = data

  const itemsList = items
    .map((item) => {
      const name = escapeHtml(getSafeProductName(item))
      const lineTotal = item.price * item.quantity
      const unit = item.unit === "piece" ? "pcs" : "kg"

      return `
        <tr>
          <td style="padding:17px 0;border-bottom:1px solid #dfc08f;color:#34231a;font-size:14px;line-height:1.6;">
            <strong style="font-size:15px;">${name}</strong><br />
            <span style="color:#735c4d;">${item.quantity} ${escapeHtml(unit)} × ${Number(item.price || 0).toFixed(0)} MAD</span>
          </td>
          <td align="right" style="padding:17px 0 17px 16px;border-bottom:1px solid #dfc08f;color:#34231a;font-size:15px;font-weight:700;white-space:nowrap;">${lineTotal.toFixed(0)} MAD</td>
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
    <body style="margin:0;padding:0;background:#f7f0e6;font-family:Arial,Helvetica,sans-serif;color:#34231a;">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Votre commande ${escapeHtml(orderId)} a bien été reçue par Pâtisserie Les Jumeaux.</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#f7f0e6;">
        <tr><td align="center" style="padding:24px 12px;">
          <table role="presentation" width="680" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:680px;background:#fffaf2;border:1px solid #b9812f;border-collapse:collapse;">
            <tr><td style="padding:20px 28px;border-bottom:1px solid #b9812f;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                <td style="font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:1px;">Pâtisserie Les Jumeaux</td>
                <td align="right" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#95672c;">Casablanca</td>
              </tr></table>
            </td></tr>
            <tr><td style="padding:42px 28px;background:#34231a;color:#fffaf2;">
              <p style="margin:0 0 12px;color:#efd49b;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px;">Commande bien reçue</p>
              <h1 style="margin:0;font-size:34px;line-height:1.05;font-weight:800;text-transform:uppercase;letter-spacing:-1px;">Merci, ${escapeHtml(customer.firstName)}.</h1>
              <p style="margin:20px 0 0;max-width:540px;color:#e1cbb9;font-size:14px;line-height:1.7;">Votre commande a été enregistrée. Notre équipe vous contactera via WhatsApp pour confirmer les détails avant sa préparation.</p>
            </td></tr>
            <tr><td style="padding:24px 28px;border-bottom:1px solid #b9812f;background:#f8eee2;">
              <span style="display:block;color:#95672c;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;">Référence de commande</span>
              <strong style="display:block;margin-top:8px;color:#34231a;font-size:21px;word-break:break-all;">${escapeHtml(orderId)}</strong>
            </td></tr>
            <tr><td style="padding:34px 28px 10px;">
              <p style="margin:0 0 6px;color:#95672c;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">01 · Votre panier</p>
              <h2 style="margin:0 0 12px;font-size:24px;line-height:1.2;text-transform:uppercase;letter-spacing:-.5px;">Détail de la commande</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${itemsList}</table>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;border:1px solid #b9812f;border-collapse:collapse;background:#f8eee2;">
              <tr>
                <td style="padding:15px 18px 6px;color:#735c4d;font-size:13px;">Sous-total</td>
                <td align="right" style="padding:15px 18px 6px;color:#34231a;font-size:14px;font-weight:700;">${subtotal.toFixed(0)} MAD</td>
              </tr>
              <tr>
                <td style="padding:6px 18px;color:#735c4d;font-size:13px;">Livraison</td>
                <td align="right" style="padding:6px 18px;color:#34231a;font-size:14px;font-weight:700;">${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}</td>
              </tr>
              <tr>
                <td style="padding:6px 18px 15px;color:#735c4d;font-size:13px;">Paiement</td>
                <td align="right" style="padding:6px 18px 15px;color:#34231a;font-size:14px;font-weight:700;">À la livraison (COD)</td>
              </tr>
              <tr style="background:#34231a;">
                <td style="padding:18px;color:#fffaf2;font-size:16px;font-weight:800;text-transform:uppercase;">Total</td>
                <td align="right" style="padding:18px;color:#efd49b;font-size:22px;font-weight:800;white-space:nowrap;">${total.toFixed(0)} MAD</td>
              </tr>
              </table>
            </td></tr>
            <tr><td style="padding:28px;">
              <p style="margin:0 0 6px;color:#95672c;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">02 · Livraison</p>
              <h2 style="margin:0 0 18px;font-size:24px;line-height:1.2;text-transform:uppercase;letter-spacing:-.5px;">Où livrer votre commande</h2>
              <div style="border-left:3px solid #b9812f;padding:4px 0 4px 18px;color:#34231a;font-size:14px;line-height:1.8;">
                <strong>${escapeHtml(customer.firstName)} ${escapeHtml(customer.lastName)}</strong><br />
                ${escapeHtml(customer.address)}<br />
                ${escapeHtml(customer.city)} ${escapeHtml(customer.postalCode)}, Maroc<br />
                ${escapeHtml(customer.phone)}
              </div>
            </td></tr>
            <tr><td style="padding:30px 28px;border-top:1px solid #b9812f;background:#f8eee2;">
              <p style="margin:0 0 15px;color:#95672c;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.6px;">La suite</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                <td width="33.33%" style="padding-right:10px;vertical-align:top;color:#34231a;font-size:12px;line-height:1.6;"><strong style="display:block;color:#b47720;font-size:10px;">01</strong>Confirmation par WhatsApp</td>
                <td width="33.33%" style="padding:0 10px;border-left:1px solid #dfc08f;vertical-align:top;color:#34231a;font-size:12px;line-height:1.6;"><strong style="display:block;color:#b47720;font-size:10px;">02</strong>Préparation par notre équipe</td>
                <td width="33.33%" style="padding-left:10px;border-left:1px solid #dfc08f;vertical-align:top;color:#34231a;font-size:12px;line-height:1.6;"><strong style="display:block;color:#b47720;font-size:10px;">03</strong>Paiement à la livraison</td>
              </tr></table>
              <p style="margin:24px 0 0;color:#735c4d;font-size:13px;line-height:1.7;">Une précision à ajouter ? Répondez directement à cet email. À très bientôt,<br /><strong style="color:#34231a;">L’équipe Les Jumeaux</strong></p>
            </td></tr>
          </table>
        </td></tr>
      </table>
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

function buildAdminPlainText(data: CheckoutPayload) {
  const { orderId, customer, items, subtotal, shipping, total } = data
  const products = items
    .map((item) => {
      const unit = item.unit === "piece" ? "pcs" : "kg"
      return `- ${getSafeProductName(item)} : ${item.quantity} ${unit} × ${Number(item.price || 0).toFixed(0)} MAD = ${(item.price * item.quantity).toFixed(0)} MAD`
    })
    .join("\n")

  return `NOUVELLE COMMANDE — PÂTISSERIE LES JUMEAUX

Référence : ${orderId}
Total à encaisser : ${total.toFixed(0)} MAD
Paiement : à la livraison (COD)

CLIENT
${customer.firstName} ${customer.lastName}
${customer.email}
${customer.phone}
${customer.address}
${customer.city} ${customer.postalCode}, Maroc
Notes : ${customer.notes || "Aucune note"}

PRODUITS
${products}

Sous-total : ${subtotal.toFixed(0)} MAD
Livraison : ${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}
Total : ${total.toFixed(0)} MAD`
}

function buildCustomerPlainText(data: CheckoutPayload) {
  const { orderId, customer, items, subtotal, shipping, total } = data
  const products = items
    .map((item) => {
      const unit = item.unit === "piece" ? "pcs" : "kg"
      return `- ${getSafeProductName(item)} : ${item.quantity} ${unit} — ${(item.price * item.quantity).toFixed(0)} MAD`
    })
    .join("\n")

  return `Bonjour ${customer.firstName},

Votre commande a bien été reçue par Pâtisserie Les Jumeaux. Notre équipe vous contactera via WhatsApp pour confirmer les détails avant sa préparation.

Référence : ${orderId}

${products}

Sous-total : ${subtotal.toFixed(0)} MAD
Livraison : ${shipping === 0 ? "Gratuite" : `${shipping.toFixed(0)} MAD`}
Total : ${total.toFixed(0)} MAD
Paiement : à la livraison (COD)

Adresse de livraison :
${customer.address}
${customer.city} ${customer.postalCode}, Maroc

À très bientôt,
L’équipe Les Jumeaux`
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
        text: buildAdminPlainText(payload),
        replyTo: customer.email,
      }),
      transporter.sendMail({
        from: mailFrom,
        to: customer.email,
        subject: `Confirmation de votre commande ${orderId} - Les Jumeaux`,
        html: customerHtml,
        text: buildCustomerPlainText(payload),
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
