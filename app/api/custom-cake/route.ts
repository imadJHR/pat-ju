import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// Types pour les données du formulaire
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

// Validation des variables d'environnement
function validateEnv() {
  const requiredEnvVars = [
    'EMAIL_HOST',
    'EMAIL_PORT',
    'EMAIL_USER',
    'EMAIL_PASS',
    'RECEIVE_EMAIL'
  ]
  
  const missing = requiredEnvVars.filter(varName => !process.env[varName])
  
  if (missing.length > 0) {
    throw new Error(`Variables d'environnement manquantes : ${missing.join(', ')}`)
  }
}

export async function POST(req: Request) {
  try {
    // Valider les variables d'environnement
    validateEnv()

    const formData = await req.formData()

    // Extraire et valider les données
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

    // ===================================
    //  CONFIG EMAIL (Nodemailer)
    // ===================================
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST!,
      port: parseInt(process.env.EMAIL_PORT!),
      secure: process.env.EMAIL_PORT === "465", // SSL pour le port 465
      auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!,
      },
      // Timeout et retry configuration
      connectionTimeout: 10000, // 10 secondes
      greetingTimeout: 10000,
      socketTimeout: 10000,
    })

    // Email content avec HTML amélioré
    const htmlContent = `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Nouvelle Demande de Gâteau Personnalisé</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #d4b05d 0%, #b8942c 100%); 
                   color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
          h2 { margin-top: 0; }
          .info-section { margin-bottom: 15px; }
          .label { font-weight: bold; color: #d4b05d; }
          .value { margin-left: 10px; }
          .highlight { background: #fff3cd; padding: 15px; border-radius: 5px; border-left: 4px solid #d4b05d; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🎂 Nouvelle Demande de Gâteau Personnalisé</h2>
            <p>Les Pâtisseries Les Jumeaux</p>
          </div>
          
          <div class="content">
            <div class="info-section">
              <p><span class="label">Nom :</span><span class="value">${orderData.name}</span></p>
              <p><span class="label">Téléphone :</span><span class="value">${orderData.phone}</span></p>
              <p><span class="label">Email :</span><span class="value">${orderData.email}</span></p>
            </div>

            <div class="info-section">
              <p><span class="label">Date de l'événement :</span><span class="value">${orderData.eventDate}</span></p>
              <p><span class="label">Type d'événement :</span><span class="value">${orderData.eventType}</span></p>
              <p><span class="label">Nombre de personnes :</span><span class="value">${orderData.guests}</span></p>
            </div>

            <div class="info-section">
              <p><span class="label">Saveur principale :</span><span class="value">${orderData.flavor}</span></p>
              <p><span class="label">Budget approximatif :</span><span class="value">${orderData.budget} MAD</span></p>
            </div>

            <div class="highlight">
              <h3>🎨 Design souhaité :</h3>
              <p>${orderData.design}</p>
            </div>

            <div class="info-section">
              <h3>✏️ Message sur le gâteau :</h3>
              <p>${orderData.cakeMessage}</p>
            </div>

            <div class="info-section">
              <h3>📝 Notes complémentaires :</h3>
              <p>${orderData.notes}</p>
            </div>
            
            <hr style="margin: 20px 0;">
            <p style="font-size: 12px; color: #666;">
              <i>Cet email a été envoyé automatiquement depuis le formulaire de contact du site Les Jumeaux.</i>
            </p>
          </div>
        </div>
      </body>
      </html>
    `

    // Version texte simple pour les clients email qui ne supportent pas HTML
    const textContent = `
      Nouvelle Demande de Gâteau Personnalisé - Les Pâtisseries Les Jumeaux
      
      Informations client:
      Nom: ${orderData.name}
      Téléphone: ${orderData.phone}
      Email: ${orderData.email}
      
      Détails de l'événement:
      Date: ${orderData.eventDate}
      Type: ${orderData.eventType}
      Nombre de personnes: ${orderData.guests}
      
      Préférences du gâteau:
      Saveur: ${orderData.flavor}
      Budget: ${orderData.budget} MAD
      
      Design souhaité:
      ${orderData.design}
      
      Message sur le gâteau:
      ${orderData.cakeMessage}
      
      Notes complémentaires:
      ${orderData.notes}
    `

    // Envoyer l'email
    const mailOptions = {
      from: `"Les Jumeaux - Commandes" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL!,
      subject: "🎂 Nouvelle demande de gâteau personnalisé",
      html: htmlContent,
      text: textContent, // Version texte alternative
      replyTo: orderData.email !== "Non fourni" ? orderData.email : undefined,
    }

    await transporter.sendMail(mailOptions)

    // Optionnel: Envoyer une confirmation au client
    if (orderData.email !== "Non fourni") {
      const confirmationMail = {
        from: `"Les Jumeaux - Confirmation" <${process.env.EMAIL_USER}>`,
        to: orderData.email,
        subject: "📬 Confirmation de votre demande de gâteau personnalisé",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #d4b05d;">Merci pour votre demande !</h2>
            <p>Bonjour ${orderData.name},</p>
            <p>Nous avons bien reçu votre demande de gâteau personnalisé pour le ${orderData.eventDate}.</p>
            <p>Notre équipe va étudier votre demande et vous recontactera dans les plus brefs délais au ${orderData.phone}.</p>
            <br>
            <p><strong>Récapitulatif de votre demande :</strong></p>
            <ul>
              <li>Type d'événement : ${orderData.eventType}</li>
              <li>Nombre de personnes : ${orderData.guests}</li>
              <li>Saveur principale : ${orderData.flavor}</li>
              <li>Budget indiqué : ${orderData.budget} MAD</li>
            </ul>
            <br>
            <p>Cordialement,<br>L'équipe des Pâtisseries Les Jumeaux</p>
          </div>
        `,
      }

      await transporter.sendMail(confirmationMail)
    }

    return NextResponse.json({ 
      success: true, 
      message: "Demande envoyée avec succès" 
    })

  } catch (error) {
    console.error("EMAIL ERROR:", error)
    
    // Message d'erreur plus précis
    let errorMessage = "Erreur lors de l'envoi de l'email"
    if (error instanceof Error) {
      errorMessage = error.message
    }
    
    return NextResponse.json({ 
      success: false, 
      error: errorMessage 
    }, { status: 500 })
  }
}