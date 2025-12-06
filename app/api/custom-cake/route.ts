import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()

    const name = formData.get("name")
    const phone = formData.get("phone")
    const email = formData.get("email") || "Non fourni"
    const eventDate = formData.get("eventDate")
    const eventType = formData.get("eventType")
    const guests = formData.get("guests")
    const flavor = formData.get("flavor")
    const budget = formData.get("budget")
    const design = formData.get("design")
    const cakeMessage = formData.get("cakeMessage")
    const notes = formData.get("notes")

    // ===================================
    //  CONFIG EMAIL (Nodemailer)
    // ===================================
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Email content
    const htmlContent = `
      <h2>Nouvelle Demande de Gâteau Personnalisé 🎂</h2>

      <p><b>Nom :</b> ${name}</p>
      <p><b>Téléphone :</b> ${phone}</p>
      <p><b>Email :</b> ${email}</p>
      <p><b>Date de l'événement :</b> ${eventDate}</p>
      <p><b>Type d'événement :</b> ${eventType}</p>
      <p><b>Nombre de personnes :</b> ${guests}</p>
      <p><b>Saveur principale :</b> ${flavor}</p>
      <p><b>Budget approximatif :</b> ${budget} MAD</p>

      <h3>🎨 Design souhaité :</h3>
      <p>${design}</p>

      <h3>Message sur le gâteau :</h3>
      <p>${cakeMessage}</p>

      <h3>Notes complémentaires :</h3>
      <p>${notes}</p>
    `

    await transporter.sendMail({
      from: `"Commande Les Jumeaux" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL, // email du pâtissier
      subject: "🍰 Nouvelle demande de gâteau personnalisé",
      html: htmlContent,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("EMAIL ERROR:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
