import { NextResponse } from 'next/server'
import { budgets, projectTypes } from '@/lib/content'
import { site } from '@/lib/site'

// Reçoit le formulaire de contact et l'envoie par email via Resend.
// Variables d'environnement (Netlify / .env.local) :
// - RESEND_API_KEY : clé API Resend (obligatoire)
// - CONTACT_TO_EMAIL : adresse qui reçoit les messages (par défaut site.email)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FROM = `${site.businessName} <formulaire@nbfullstack.fr>`

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)
}

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return error('Requête invalide.', 400)
  }

  const field = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim() : '')
  const name = field('name')
  const email = field('email')
  const project = field('project')
  const budget = field('budget')
  const message = field('message')

  // Champ invisible pour les humains : s'il est rempli, c'est un robot. On fait semblant que tout va bien.
  if (field('website')) return NextResponse.json({ ok: true })

  if (!name || name.length > 100) return error('Merci d’indiquer votre nom.', 400)
  if (!EMAIL_PATTERN.test(email) || email.length > 200) return error('Merci d’indiquer une adresse email valide.', 400)
  if (!projectTypes.includes(project)) return error('Merci de choisir un type de projet.', 400)
  if (budget && !budgets.includes(budget)) return error('Budget invalide.', 400)
  if (message.length < 10 || message.length > 5000) return error('Votre message doit contenir entre 10 et 5 000 caractères.', 400)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Formulaire de contact : RESEND_API_KEY manquante')
    return error('L’envoi est momentanément indisponible.', 500)
  }

  const details = [
    ['Nom', name],
    ['Email', email],
    ['Type de projet', project],
    ['Budget', budget || 'Non précisé'],
  ]

  const text = `${details.map(([label, value]) => `${label} : ${value}`).join('\n')}\n\nMessage :\n${message}`
  const html = `
    <h2 style="margin:0 0 16px">Nouveau message depuis nbfullstack.fr</h2>
    <table style="border-collapse:collapse;margin-bottom:16px">
      ${details.map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#61705d">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`).join('')}
    </table>
    <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    <p style="margin-top:24px;color:#7a8876;font-size:13px">Répondez directement à cet email pour écrire à ${escapeHtml(name)}.</p>
  `

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject: `Nouveau projet : ${project} — ${name}`,
      text,
      html,
    }),
  })

  if (!response.ok) {
    console.error('Formulaire de contact : échec Resend', response.status, await response.text())
    return error('L’envoi a échoué.', 502)
  }

  return NextResponse.json({ ok: true })
}
