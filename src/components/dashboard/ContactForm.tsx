import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { useToastStore } from '@/store/toastStore'
import { Input, Textarea, Grid2, FieldGroup } from '@/components/ui/Form'

interface ContactFormProps {
  subject?: string
}

export function ContactForm({ subject }: ContactFormProps) {
  const { t } = useLang()
  const toast = useToastStore((s) => s.push)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // TODO: POST /api/contact with form data
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setSent(true)
    toast(t('Message envoyé avec succès ✓', 'Message sent successfully ✓'), 'ok')
    setTimeout(() => setSent(false), 3000)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Grid2>
        <FieldGroup>
          <Input label={t('Prénom', 'First name')} required placeholder="Aminata" />
        </FieldGroup>
        <FieldGroup>
          <Input label={t('Nom', 'Last name')} placeholder="Diallo" />
        </FieldGroup>
      </Grid2>
      <FieldGroup>
        <Input label="Email" required type="email" placeholder="your@email.com" />
      </FieldGroup>
      {subject && (
        <FieldGroup>
          <Input label={t('Sujet', 'Subject')} defaultValue={subject} readOnly />
        </FieldGroup>
      )}
      <FieldGroup>
        <Textarea label="Message" required />
      </FieldGroup>
      <button
        type="submit"
        disabled={loading || sent}
        className="w-full bg-ink text-white border-0 cursor-pointer font-display text-[11px] tracking-[2px] uppercase px-7 py-3.5 mt-1 hover:bg-ac transition-colors duration-200 disabled:opacity-60"
      >
        {sent
          ? t('MESSAGE ENVOYÉ ✓', 'MESSAGE SENT ✓')
          : loading
          ? t('ENVOI...', 'SENDING...')
          : t('ENVOYER LE MESSAGE', 'SEND MESSAGE')}
      </button>
    </form>
  )
}
