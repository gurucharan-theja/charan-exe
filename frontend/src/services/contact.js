import { PROFILE } from '../data/profile'

const BASE = import.meta.env.VITE_API_URL

function openEmailApp({ name, email, subject, message }) {
  const body = `${message}\n\nFrom: ${name} <${email}>`
  window.location.href =
    `mailto:${PROFILE.socials.email}` +
    `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Returns 'saved' when the backend stored the message, or 'email' when we fell back.
export async function submitContact(values) {
  if (BASE) {
    try {
      const res = await fetch(`${BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (res.ok) return 'saved'
    } catch {
      // backend off or unreachable: use the email fallback below
    }
  }

  openEmailApp(values)
  return 'email'
}