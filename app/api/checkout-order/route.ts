import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      orderId,
      customer,
      items,
      subtotal,
      shipping,
      total,
    } = body

    // ======================
    // EMAIL
    // ======================
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: process.env.EMAIL_PORT === "465",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    const productsHtml = items.map((item: any) => `
      <li>
        ${item.name} – ${item.quantity} × ${item.price} MAD
      </li>
    `).join("")

    await transporter.sendMail({
      from: `"Nouvelle commande" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL,
      subject: `🛒 Nouvelle commande ${orderId}`,
      html: `
        <h2>Nouvelle commande</h2>
        <p><b>Client:</b> ${customer.firstName} ${customer.lastName}</p>
        <p><b>Téléphone:</b> ${customer.phone}</p>
        <p><b>Email:</b> ${customer.email}</p>
        <p><b>Adresse:</b> ${customer.address}, ${customer.city}</p>

        <h3>Produits</h3>
        <ul>${productsHtml}</ul>

        <p><b>Sous-total:</b> ${subtotal} MAD</p>
        <p><b>Livraison:</b> ${shipping} MAD</p>
        <p><b>Total:</b> ${total} MAD</p>
      `,
    })

    // ======================
    // WHATSAPP MESSAGE
    // ======================
    const productsText = items.map((item: any) =>
      `• ${item.name} – ${item.quantity} × ${item.price} MAD`
    ).join("\n")

    const whatsappMessage = `
🛒 NOUVELLE COMMANDE

ID: ${orderId}

👤 ${customer.firstName} ${customer.lastName}
📞 ${customer.phone}
📍 ${customer.address}, ${customer.city}

📦 PRODUITS
${productsText}

💰 TOTAL: ${total} MAD
    `.trim()

    const whatsappUrl =
      `https://wa.me/${process.env.WHATSAPP_PHONE}?text=` +
      encodeURIComponent(whatsappMessage)

    return NextResponse.json({
      success: true,
      whatsappUrl,
    })

  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}
