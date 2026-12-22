export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}
export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
  if (!v.email.trim()) e.email = 'Please enter your email.'
  else if (!EMAIL.test(v.email.trim())) e.email = 'That email doesn’t look right — check for typos.'
  if (v.subject.trim().length < 3) e.subject = 'Add a short subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  else if (v.message.length > 3000) e.message = 'Please keep it under 3000 characters.'
  return e
}
