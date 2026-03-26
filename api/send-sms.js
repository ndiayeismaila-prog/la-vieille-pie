const twilio = require('twilio')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { formData } = req.body

  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  )

  const dateFormatee = new Date(formData.date).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  try {
    // SMS au CLIENT
    await client.messages.create({
      body: `La Vieille Pie vous confirme votre réservation :\n📅 ${dateFormatee}\n🕐 ${formData.heure}\n👥 ${formData.personnes} personne(s)\n📍 ${formData.espace}\nMerci et à bientôt !`,
      from: process.env.TWILIO_PHONE,
      to: `${formData.indicatif}${formData.telephone.replace(/\s/g, '')}`,
    })

    // SMS au RESTAURANT
    await client.messages.create({
      body: `🔔 Nouvelle réservation La Vieille Pie :\n${formData.civilite} ${formData.prenom} ${formData.nom}\n📅 ${dateFormatee} à ${formData.heure}\n👥 ${formData.personnes} personne(s)\n📍 ${formData.espace}\n📱 ${formData.indicatif}${formData.telephone}${formData.email ? '\n✉️ ' + formData.email : ''}${formData.note ? '\n📝 ' + formData.note : ''}`,
      from: process.env.TWILIO_PHONE,
      to: '+33605590084',
    })

    res.status(200).json({ success: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'SMS failed' })
  }
}
