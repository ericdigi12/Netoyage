import * as sdk from '@botpress/sdk'

const bot = new sdk.Bot()

// ============================================
// MARRAKECH AUXILIAIRE — BOT WHATSAPP
// ============================================

const COMPANY = "Marrakech Auxiliaire"
const WHATSAPP = "+212675724600"
const WHATSAPP_LINK = "https://wa.me/212675724600"

const SERVICES = [
  { name: "🧹 Nettoyage fin chantier", price: "À partir de 500 MAD" },
  { name: "🏢 Nettoyage bureaux", price: "À partir de 400 MAD" },
  { name: "🔨 Nettoyage après travaux", price: "À partir de 5 MAD/m²" },
  { name: "🪟 Nettoyage vitres", price: "À partir de 200 MAD" },
  { name: "🛋️ Nettoyage canapés et moquettes", price: "À partir de 150 MAD" },
  { name: "🪄 Nettoyage tapis", price: "À partir de 50 MAD" },
  { name: "✨ Traitement des sols", price: "À partir de 25 MAD/m²" },
  { name: "🐀 Désinsectisation / Dératisation", price: "Sur devis" }
]

const ZONES = [
  "Marrakech centre",
  "Guéliz", 
  "Hivernage",
  "Palmeraie",
  "Route de Casablanca",
  "Autres zones sur demande"
]

// ============================================
// MESSAGE D'ACCUEIL
// ============================================

bot.message(async ({ message, client }) => {
  const { conversationId } = message

  await client.createMessage({
    conversationId,
    userId: message.userId,
    type: 'text',
    payload: {
      text: `Bonjour 👋 Bienvenue chez ${COMPANY} !

Service de nettoyage professionnel à Marrakech.

Que souhaitez-vous faire ?
1️⃣ Prendre un rendez-vous
2️⃣ Voir nos services et tarifs
3️⃣ Notre zone de couverture
4️⃣ Nous contacter directement`
    }
  })
})

// ============================================
// GESTION DES CHOIX
// ============================================

bot.message(async ({ message, client }) => {
  const { conversationId } = message
  const text = message.payload.text?.toLowerCase() || ''

  // CHOIX 1 — Prendre rendez-vous
  if (text.includes('1') || text.includes('rendez') || text.includes('réserver')) {
    await client.createMessage({
      conversationId,
      userId: message.userId,
      type: 'text',
      payload: {
        text: `Pour prendre votre rendez-vous 📅

Choisissez votre service :

${SERVICES.map((s, i) => `${i + 1}. ${s.name}\n   ${s.price}`).join('\n\n')}

Répondez avec le numéro du service souhaité.`
      }
    })
  }

  // CHOIX 2 — Services et tarifs
  else if (text.includes('2') || text.includes('service') || text.includes('tarif') || text.includes('prix')) {
    await client.createMessage({
      conversationId,
      userId: message.userId,
      type: 'text',
      payload: {
        text: `Nos services et tarifs 💰

${SERVICES.map(s => `${s.name}\n💰 ${s.price}`).join('\n\n')}

📅 Disponibilités :
Lundi — Samedi : 8h00 — 20h00
Dimanche : Sur rendez-vous

Pour réserver tapez 1 ou écrivez "rendez-vous"`
      }
    })
  }

  // CHOIX 3 — Zone de couverture
  else if (text.includes('3') || text.includes('zone') || text.includes('secteur') || text.includes('quartier')) {
    await client.createMessage({
      conversationId,
      userId: message.userId,
      type: 'text',
      payload: {
        text: `Notre zone de couverture 📍

${ZONES.map(z => `✅ ${z}`).join('\n')}

Vous êtes dans une autre zone ?
Contactez-nous directement pour vérifier.

${WHATSAPP_LINK}`
      }
    })
  }

  // CHOIX 4 — Contact direct
  else if (text.includes('4') || text.includes('contact') || text.includes('appel') || text.includes('téléphone')) {
    await client.createMessage({
      conversationId,
      userId: message.userId,
      type: 'text',
      payload: {
        text: `Contactez-nous directement 📞

📱 WhatsApp : ${WHATSAPP}
🔗 Lien direct : ${WHATSAPP_LINK}

⏰ Disponibles :
Lundi — Samedi : 8h00 — 20h00
Dimanche : Sur rendez-vous

Nous répondons rapidement ✅`
      }
    })
  }

  // Sélection d'un service pour rendez-vous
  else if (/^[1-8]$/.test(text.trim())) {
    const serviceIndex = parseInt(text.trim()) - 1
    const service = SERVICES[serviceIndex]
    
    if (service) {
      await client.createMessage({
        conversationId,
        userId: message.userId,
        type: 'text',
        payload: {
          text: `Parfait ! Vous avez choisi :

${service.name}
💰 ${service.price}

Pour finaliser votre rendez-vous
contactez-nous directement sur WhatsApp 👇

${WHATSAPP_LINK}

Précisez :
📍 Votre adresse à Marrakech
📅 Date et heure souhaitées
📐 Superficie (si applicable)

Nous confirmons sous 2 heures ✅`
        }
      })
    }
  }

  // Message non reconnu
  else {
    await client.createMessage({
      conversationId,
      userId: message.userId,
      type: 'text',
      payload: {
        text: `Je n'ai pas compris votre demande 😅

Tapez :
1️⃣ Pour prendre un rendez-vous
2️⃣ Pour voir nos services
3️⃣ Pour notre zone de couverture
4️⃣ Pour nous contacter

Ou écrivez directement votre demande.`
      }
    })
  }
})

export default bot
