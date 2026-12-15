import { PROFILE } from '../data/profile'

// Phase 5 replaces this with a POST to /api/contact.
export function submitContact({ name, email, subject, message }) {
  const body = `${message}\n\nFrom: ${name} <${email}>`
  window.location.href =
    `mailto:${PROFILE.socials.email}` +
    `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}