import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import LiquidButton from '../components/LiquidButton'
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons'
import { PROFILE } from '../data/profile'
import { submitContact } from '../services/contact'

const EMPTY = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name.'
  if (!v.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = 'Enter a valid email address.'
  if (!v.subject.trim()) errors.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

const inputClass = (error) =>
  `w-full rounded-lg border bg-canvas/70 px-4 py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-400 focus:ring-red-400/30'
      : 'border-line focus:border-system-light focus:ring-system-light/30'
  }`

function Field({ name, label, error, children }) {
  return (
    <div>
      <label htmlFor={`field-${name}`} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`field-${name}-error`} role="alert" className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null) // null, 'saved' or 'email'
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)

    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus()
      return
    }

    setSending(true)
    const result = await submitContact(values)
    setSending(false)
    setSent(result)
    if (result === 'saved') setValues(EMPTY)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.socials.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard blocked: the address is visible, so it can be copied by hand
    }
  }

  const fieldProps = (name) => ({
    id: `field-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `field-${name}-error` : undefined,
    className: inputClass(errors[name]),
  })

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* left: details */}
          <div>
            <SectionHeading code="05" label="Contact" title="Let's work together" />
            <Reveal delay={80}>
              <p className="mt-4 max-w-md text-muted">
                I'm looking for internships and entry-level roles. Send me a message and I'll reply
                as soon as I can.
              </p>

              <div className="system-window mt-8 flex items-center gap-3 rounded-xl border border-line p-4">
                <span className="min-w-0 flex-1 truncate font-mono text-sm">
                  {PROFILE.socials.email}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-xs text-muted transition-colors hover:bg-white/5 hover:text-ink"
                >
                  {copied ? <Check size={16} className="text-system-light" /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="mt-6 flex items-center gap-1">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <GithubIcon />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="system-window hud-corners card-3d-lift space-y-5 rounded-xl border border-line p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-widest text-muted">
                <span className="text-system-light">DIRECT MESSAGE</span>
                <span>OPEN CHANNEL</span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Name" error={errors.name}>
                  <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />
                </Field>
                <Field name="email" label="Email" error={errors.email}>
                  <input type="email" autoComplete="email" placeholder="you@company.com" {...fieldProps('email')} />
                </Field>
              </div>

              <Field name="subject" label="Subject" error={errors.subject}>
                <input type="text" placeholder="Internship opportunity" {...fieldProps('subject')} />
              </Field>

              <Field name="message" label="Message" error={errors.message}>
                <textarea rows={5} placeholder="Tell me about the role or project" {...fieldProps('message')} />
              </Field>

              <LiquidButton type="submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
              </LiquidButton>

              {sent && (
                <p
                  role="status"
                  className="rounded-lg border border-system-light/40 bg-system/10 px-4 py-3 text-sm text-ink"
                >
                  <span className="mr-2 font-mono text-xs text-system-light">[ READY ]</span>
                  {sent === 'saved'
                    ? 'Message sent. Thank you, I will reply as soon as I can.'
                    : 'Your email app should open with the message ready to send. If nothing opens, copy my address from the left and send it from there.'}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
