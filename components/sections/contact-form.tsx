'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { Send } from 'lucide-react'
import { budgets, projectTypes } from '@/lib/content'
import { site } from '@/lib/site'

const fieldClass = 'mt-2 w-full rounded-xl border border-line-strong bg-surface px-4 py-3 font-normal text-ink outline-none focus:ring-2 focus:ring-brand'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [formError, setFormError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setFormError('Merci de compléter les champs obligatoires.')
      form.reportValidity()
      return
    }

    setFormError('')
    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        setFormError(result.error ?? '')
        setStatus('error')
        return
      }

      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative rounded-3xl bg-paper p-6 text-ink sm:p-8">
      {/* Piège à robots : invisible pour les visiteurs, rempli automatiquement par les bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Nom
          <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Type de projet
          <select name="project" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Choisir une option</option>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Budget <span className="font-normal text-subtle">(optionnel)</span>
          <select name="budget" defaultValue="" className={fieldClass}>
            <option value="">Choisir une fourchette</option>
            {budgets.map((budget) => <option key={budget}>{budget}</option>)}
          </select>
        </label>
      </div>

      <label className="mt-5 block text-sm font-semibold">
        Message
        <textarea name="message" required minLength={10} maxLength={5000} rows={5} className={`${fieldClass} resize-none`} />
      </label>

      {formError && status !== 'error' && <p className="mt-4 text-sm text-red-700 dark:text-red-400" role="alert">{formError}</p>}
      {status === 'error' && (
        <p className="mt-4 text-sm text-red-700 dark:text-red-400" role="alert">
          {formError || 'L’envoi a échoué.'} Écrivez-moi directement à{' '}
          <a href={`mailto:${site.email}`} className="underline">{site.email}</a> ou sur WhatsApp au {site.phone}.
        </p>
      )}
      {status === 'sent' && (
        <p className="mt-4 text-sm font-semibold text-brand" role="status">
          Merci, votre message est bien envoyé ! Je vous réponds sous 48h.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex items-center rounded-full bg-ink px-6 py-4 text-sm font-semibold text-paper transition-opacity disabled:opacity-60"
      >
        <Send className="mr-2 size-4" />
        {status === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-subtle">
        Vos informations servent uniquement à répondre à votre demande. Pour en savoir plus et exercer vos droits, consultez la{' '}
        <Link href="/politique-de-confidentialite" className="underline underline-offset-2">politique de confidentialité</Link>.
      </p>
    </form>
  )
}
